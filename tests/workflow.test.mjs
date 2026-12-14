import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import fs from 'node:fs';
import worker from '../public/_worker.js';
const db=new DatabaseSync(':memory:');db.exec(fs.readFileSync(new URL('../schema.sql',import.meta.url),'utf8'));
let failDashboardQuery=false;
const D1={prepare(q){const make=v=>({first:async()=>{if(failDashboardQuery&&q.includes('FROM bk_campaigns WHERE open=1'))throw new Error('D1 simulée: indicateur indisponible');return db.prepare(q).get(...v)},all:async()=>({results:db.prepare(q).all(...v)}),run:async()=>{const r=db.prepare(q).run(...v);return {meta:{changes:Number(r.changes),last_row_id:Number(r.lastInsertRowid)}}}});return {...make([]),bind(...v){if(!v.length)throw new Error('Adaptateur strict: bind vide');return make(v)}}},async batch(st){return Promise.all(st.map(s=>s.run()))}};
const kv=new Map(),r2=new Map();
const env={city_d1:D1,city_kv:{get:async(k)=>kv.get(k),put:async(k,v)=>kv.set(k,v)},city_r2:{get:async k=>r2.has(k)?{body:r2.get(k)}:null,put:async(k,v)=>r2.set(k,v),delete:async k=>r2.delete(k)},ADMIN_EMAIL:'test@example.org',ADMIN_PASSWORD:'password-test-long-123456',CODE_PEPPER:'0123456789012345678901234567890123456789'};
const origin='https://bouakro.example';
async function req(path,cookie='',fields=null,source=origin){
if(path==='/login'&&fields&&!('login_csrf' in fields)){const login=await req('/?connexion=admin');cookie=ck(login);fields={...fields,login_csrf:(await login.text()).match(/name="login_csrf" value="([^"]+)"/)[1]}}
const headers={cookie};if(source!==null)headers.origin=source;let body;if(fields){body=new URLSearchParams(fields);headers['content-type']='application/x-www-form-urlencoded'}return worker.fetch(new Request(origin+path,{method:fields?'POST':'GET',headers,body}),env)}
const csrf=async(path,cookie)=>{const r=await req(path,cookie);assert.equal(r.status,200);return (await r.text()).match(/name="csrf" value="([^"]+)"/)[1]};
const ck=r=>r.headers.get('set-cookie').split(';')[0];
test('Parcours de bout en bout : comptes, membres, relations, abonnements et cotisations',async()=>{
 const home=await req('/');assert.equal(home.status,200);const homeHtml=await home.text();assert.match(homeHtml,/Nom et prénoms du chef de famille/);assert.match(homeHtml,/chef-bouakro\.jpg/);assert.match(homeHtml,/chef-tenue-traditionnelle\.jpg/);assert.match(homeHtml,/KOUAKOU AMANI DENIS/);assert.match(await (await req('/?connexion=admin')).text(),/Adresse électronique/);
 assert.equal((await req('/admin/dashboard')).status,401);
 const adminCredentials={mode:'admin',email:env.ADMIN_EMAIL,password:env.ADMIN_PASSWORD};
 assert.equal((await req('/login','',{...adminCredentials,login_csrf:''},null)).status,403);
 assert.equal((await req('/login','',adminCredentials,'https://evil.example')).status,403);
 let r=await req('/login','',adminCredentials,'null');assert.equal(r.status,303);const admin=ck(r);const a=await csrf('/admin/dashboard',admin);
 const emptyDashboard=await req('/admin/dashboard',admin);assert.equal(emptyDashboard.status,200);const emptyHtml=await emptyDashboard.text();assert.match(emptyHtml,/Tableau de bord/);assert.match(emptyHtml,/Cotisations encaissées/);assert.match(emptyHtml,/0 F CFA/);assert.doesNotMatch(emptyHtml,/Certains indicateurs/);
 failDashboardQuery=true;
 const partial=await req('/admin/dashboard',admin);assert.equal(partial.status,200);const partialHtml=await partial.text();assert.match(partialHtml,/Certains indicateurs/);assert.match(partialHtml,/Indisponible/);assert.match(partialHtml,/Cotisations encaissées/);
 failDashboardQuery=false;
 assert.equal((await req('/admin/familles',admin,{csrf:'bad',name:'Invalid',head:'Invalid'},null)).status,403);
 r=await req('/admin/familles',admin,{csrf:a,name:'Famille Test',head:'Chef Test'},null);assert.equal(r.status,303);
 const codes=[];for(const name of ['Parent Test','Enfant Test','Tiers Test']){r=await req('/admin/population/nouveau',admin,{csrf:a,name,family_id:'1',consent:'1',status:'Vivant'});assert.equal(r.status,200);codes.push((await r.text()).match(/<h2>([0-9]{3}BK[0-9]{4})<\/h2>/)[1])}
 assert.equal(new Set(codes).size,3);
 assert.equal(db.prepare('select count(*) n from bk_members').get().n,3);assert.match(await (await req('/admin/dashboard',admin)).text(),/Population<\/div><div class="stat">3<\/div>/);
 assert.equal((await req('/admin/population/1/relation',admin,{csrf:a,other:'2',kind:'enfant'})).status,303);
 assert.notEqual((await req('/admin/population/2/relation',admin,{csrf:a,other:'1',kind:'enfant'})).status,303);
 r=await req('/login','',{mode:'population',head:'Chef Test',code:codes[0]},null);assert.equal(r.status,303);const pop=ck(r),p=await csrf('/population/dashboard',pop);
 assert.equal((await req('/population/membres/1',pop)).status,403);
 assert.equal((await req('/population/paiements',pop,{csrf:p,kind:'monthly',reference:'WAVE_TEST_1'})).status,303);
 assert.equal((await req('/population/membres/1',pop)).status,403);
 assert.equal((await req('/admin/paiements/1',admin,{csrf:a,status:'confirmed',verified:'1'})).status,303);
 assert.equal((await req('/population/membres/1',pop)).status,200);
 assert.equal((await req('/population/membres/2',pop)).status,200);
 assert.equal((await req('/population/membres/3',pop)).status,403);
 assert.equal((await req('/admin/rapports',pop)).status,403);
 assert.equal((await req('/population/membres/2/modifier',pop)).status,403);
 assert.notEqual((await req('/population/paiements',pop,{csrf:p,kind:'monthly',reference:'wave_test_1'})).status,303);
 assert.equal((await req('/admin/cotisations/nouveau',admin,{csrf:a,title:'Fête du village',amount:'3500',target:'70000'})).status,303);
 r=await req('/population/cotisations/1',pop);assert.match(await r.text(),/amount=3500/);
 assert.equal((await req('/population/paiements',pop,{csrf:p,kind:'contribution',campaign_id:'1',reference:'WAVE_TEST_2',amount:'1'})).status,303);
 assert.equal(db.prepare('SELECT amount FROM bk_payments WHERE id=2').get().amount,3500);
 const expiry=db.prepare('SELECT expiry FROM bk_members WHERE id=1').get().expiry;
 assert.equal((await req('/admin/paiements/2',admin,{csrf:a,status:'confirmed',verified:'1'})).status,303);
 assert.equal(db.prepare('SELECT expiry FROM bk_members WHERE id=1').get().expiry,expiry);
 assert.notEqual((await req('/admin/paiements/2',admin,{csrf:a,status:'confirmed',verified:'1'})).status,303);
 assert.equal((await req('/admin/projets/nouveau',admin,{csrf:a,title:'Test projet',description:'Public',public:'1'})).status,303);
 assert.match(await (await req('/projets')).text(),/Test projet/);
 assert.equal((await req('/admin/parametres',admin,{csrf:a,description:'Bienvenue au village'})).status,303);
 assert.equal(kv.get('bk:public:description'),'Bienvenue au village');
 assert.equal((await req('/population/membres/2/archive',pop,{csrf:p})).status,403);
 assert.equal((await req('/logout',pop,{csrf:p})).status,303);
 assert.equal((await req('/population/dashboard',pop)).status,401);
});

test('Récupération, mémorisation et double authentification TOTP',async()=>{
 const {createHmac}=await import('node:crypto');
 const credentials={mode:'admin',email:env.ADMIN_EMAIL,password:env.ADMIN_PASSWORD};
 const home=await (await req('/?connexion=admin')).text();
 assert.match(home,/data-password-toggle="admin-password"/);
 assert.match(home,/name="remember"/);
 assert.match(home,/Mot de passe oublié/);
 assert.match(await (await req('/')).text(),/Accéder à mon espace/);
 assert.equal((await req('/recuperation-admin')).status,200);
 assert.equal((await req('/recuperation-code')).status,200);
 assert.equal((await req('/login','',{mode:'population',head:'Mauvais chef',code:'code-inexistant'})).status,401);
 const before=await req('/login','',{...credentials,remember:'1'});assert.equal(before.status,303);
 assert.match(before.headers.get('set-cookie'),/Max-Age=604800/);
 const old=ck(before);
 // Public RFC test secret (only in tests); use randomized secret in production.
 env.ADMIN_TOTP_SECRET='GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ';
 assert.equal((await req('/admin/dashboard',old)).status,401);
 assert.match(await (await req('/?connexion=admin')).text(),/Code de double authentification/);
 assert.equal((await req('/login','',credentials)).status,401);
 assert.equal((await req('/login','',{...credentials,otp:'abcdef'})).status,401);
 const counter=Buffer.alloc(8);counter.writeBigUInt64BE(BigInt(Math.floor(Date.now()/30000)));
 const mac=createHmac('sha1',Buffer.from('12345678901234567890')).update(counter).digest();
 const otp=String((mac.readUInt32BE(mac[mac.length-1]&15)&0x7fffffff)%1000000).padStart(6,'0');
 const ok=await req('/login','',{...credentials,otp});assert.equal(ok.status,303);
 assert.doesNotMatch(ok.headers.get('set-cookie'),/Max-Age=/);
 assert.equal((await req('/admin/dashboard',ck(ok))).status,200);
 assert.equal((await req('/login','',{...credentials,otp})).status,401);
 env.ADMIN_PASSWORD='password-recovery-987654321';
 assert.equal((await req('/admin/dashboard',ck(ok))).status,401);
});

test('Registre familial enrichi : séparation des familles, biographie, branches, archives, rapports et délégation',async()=>{
 db.prepare('DELETE FROM bk_rate').run();
 delete env.ADMIN_TOTP_SECRET;
 const login=await req('/login','',{mode:'admin',email:env.ADMIN_EMAIL,password:env.ADMIN_PASSWORD});
 assert.equal(login.status,303);const admin=ck(login),a=await csrf('/admin/dashboard',admin);
 const post=(path,fields)=>req(path,admin,{csrf:a,...fields});
 assert.equal((await req('/admin/familles/1',admin)).status,200);
 assert.equal((await post('/admin/familles/1/branches/nouveau',{name:'Branche A',ancestor_id:'1',history:'Origine historique'})).status,303);
 assert.equal((await post('/admin/population/1/details',{branch_id:'1',enfance:'Souvenirs de jeunesse'})).status,303);
 assert.match(await (await req('/admin/population/1',admin)).text(),/Souvenirs de jeunesse/);
 assert.equal((await post('/admin/familles/1/faits/nouveau',{title:'Fait historique',member_id:'1',branch_id:'1',date:'2000-01-01',category:'Tradition',description:'Mémoire'})).status,303);
 assert.equal((await post('/admin/familles/1/evenements/nouveau',{title:'Réunion familiale',date:'2030-01-01'})).status,303);
 for(const path of ['membres','branches','faits','faits/1','evenements','chronologie','recherche?q=Fait','galerie','documents','arbre','rapports','rapports/livre','autorisations']){
  const response=await req('/admin/familles/1/'+path,admin);assert.equal(response.status,200,path+': '+(await response.text()).slice(0,200));
 }
 const csv=await req('/admin/familles/1/rapports/csv',admin);assert.equal(csv.status,200);assert.match(await csv.text(),/Parent Test/);
 assert.match(await (await req('/admin/familles/1/arbre?membre=1',admin)).text(),/Enfant Test/);
 assert.equal((await post('/admin/familles',{name:'Famille B',head:'Chef B'})).status,303);
 assert.equal((await post('/admin/familles/2/faits/nouveau',{title:'Faux rattachement',member_id:'1'})).status,400);
 assert.equal((await req('/admin/familles/2/faits/1',admin)).status,404);
 assert.equal((await post('/admin/familles/1/autorisations',{member_id:'1',role:'contributeur'})).status,303);
 const sess='b'.repeat(48), hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(sess));
 db.prepare('INSERT INTO bk_sessions VALUES(?,?,?,?,?)').run(Buffer.from(hash).toString('hex'),'population',1,'test-csrf',Date.now()+500000);
 const pop='bk_session='+sess;
 assert.equal((await req('/admin/familles/1',pop)).status,403);
 const upload=new FormData();upload.set('csrf',a);upload.set('member_id','1');upload.set('album','Souvenirs');upload.append('files',new Blob([Uint8Array.of(255,216,255,217)],{type:'image/jpeg'}),'photo.jpg');upload.append('files',new Blob(['%PDF-1.4'],{type:'application/pdf'}),'archive.pdf');
 const uploaded=await worker.fetch(new Request(origin+'/admin/familles/1/galerie',{method:'POST',headers:{cookie:admin,origin},body:upload}),env);assert.equal(uploaded.status,303);
 const media=db.prepare('SELECT media_id FROM bk_family_media ORDER BY media_id').all();assert.equal(media.length,2);
 assert.equal((await req('/media/'+media[0].media_id,pop)).status,403);
 assert.equal((await req('/media/'+media[0].media_id,admin)).status,200);
 assert.equal((await post('/admin/familles/1/galerie/'+media[0].media_id+'/archiver',{})).status,303);
 assert.equal((await req('/media/'+media[0].media_id,admin)).status,404);
 assert.equal((await post('/admin/familles/1/faits/nouveau',{title:'Fait partagé',member_id:'1',shared:'1'})).status,303);
 const ownProfile=await (await req('/population/membres/1',pop)).text();assert.match(ownProfile,/Fait partagé/);assert.doesNotMatch(ownProfile,/Fait historique/);
 assert.equal((await req('/admin/familles/1/rapports/csv',pop)).status,403);
 assert.equal((await req('/population/propositions',pop,{csrf:'test-csrf',title:'Suggestion',description:'Un souvenir'})).status,303);
 assert.equal((await post('/admin/familles/1/autorisations/1/traiter',{status:'approved'})).status,303);
 assert.equal(db.prepare('SELECT status FROM bk_family_submissions WHERE id=1').get().status,'approved');
 assert.equal((await post('/admin/familles/1/faits/1/archiver',{})).status,303);
 assert.equal((await req('/admin/familles/1/faits/1',admin)).status,404);
});

test('Codes courts : ancien code compatible, collision évitée, renouvellement et révocation',async(t)=>{
 const {createHmac}=await import('node:crypto');
 db.prepare('DELETE FROM bk_rate').run();
 const hash=code=>createHmac('sha256',env.CODE_PEPPER).update(code.toLowerCase()).digest('hex');
 const legacy='0123456789abcdef0123456789abcdef';
 // Reserve a known code in a different member and simulate a random collision.
 db.prepare('UPDATE bk_members SET code_hash=? WHERE id=2').run(hash('123BK4567'));
 db.prepare('UPDATE bk_members SET code_hash=? WHERE id=3').run(hash(legacy));
 let old=await req('/login','',{mode:'population',head:'Chef Test',code:legacy});
 assert.equal(old.status,303);
 const admin=ck(await req('/login','',{mode:'admin',email:env.ADMIN_EMAIL,password:env.ADMIN_PASSWORD}));
 const a=await csrf('/admin/dashboard',admin);
 const original=crypto.getRandomValues.bind(crypto);
 let candidates=[1234567,4582600];
 const randomMock=t.mock.method(crypto,'getRandomValues',a=>{
  if(a instanceof Uint32Array&&a.length===1&&candidates.length){a[0]=candidates.shift();return a}
  return original(a);
 });
 const renewed=await req('/admin/population/3/code',admin,{csrf:a});
 randomMock.mock.restore();
 assert.equal(renewed.status,200);
 assert.match(await renewed.text(),/<h2>458BK2600<\/h2>/);
 assert.equal(candidates.length,0);
 assert.equal(db.prepare('SELECT code_hash FROM bk_members WHERE id=3').get().code_hash,hash('458BK2600'));
 assert.equal((await req('/population/dashboard',ck(old))).status,401);
 assert.equal((await req('/login','',{mode:'population',head:'Chef Test',code:legacy})).status,401);
 assert.equal((await req('/login','',{mode:'population',head:'Chef Test',code:'458bk2600'})).status,303);
 assert.equal((await req('/login','',{mode:'population',head:'Autre chef',code:'458BK2600'})).status,401);
 // Rotate a second time, then force a retry of a previously retired short code.
 candidates=[8641357];
 const rotate=t.mock.method(crypto,'getRandomValues',a=>{if(a instanceof Uint32Array&&candidates.length){a[0]=candidates.shift();return a}return original(a)});
 assert.match(await (await req('/admin/population/3/code',admin,{csrf:a})).text(),/<h2>864BK1357<\/h2>/);
 rotate.mock.restore();
 candidates=[4582600,7654321];
 const reuse=t.mock.method(crypto,'getRandomValues',a=>{if(a instanceof Uint32Array&&candidates.length){a[0]=candidates.shift();return a}return original(a)});
 assert.match(await (await req('/admin/population/3/code',admin,{csrf:a})).text(),/<h2>765BK4321<\/h2>/);
 reuse.mock.restore();
 assert.equal(candidates.length,0);
 // Rate limits apply by normalized family name as well as across one IP.
 const familyKey='login:family:'+createHmac('sha256',env.CODE_PEPPER).update('chef test').digest('hex');
 db.prepare('INSERT OR REPLACE INTO bk_rate VALUES(?,?,?)').run(familyKey,Math.floor(Date.now()/900000),50);
 assert.equal((await req('/login','',{mode:'population',head:'CHEF TEST',code:'765BK4321'})).status,429);
});

test('Formulaire dossier professionnel, pièces jointes R2, consultation, téléchargement et confidentialité',async()=>{
 db.prepare('DELETE FROM bk_rate').run();
 const adminResponse=await req('/login','',{mode:'admin',email:env.ADMIN_EMAIL,password:env.ADMIN_PASSWORD});
 assert.equal(adminResponse.status,303);
 const admin=ck(adminResponse),a=await csrf('/admin/dashboard',admin);
 const add=await req('/admin/faits/nouveau?member=1',admin);
 assert.equal(add.status,200);
 const markup=await add.text();
 for(const label of ['Identification du dossier','Rattachement et suivi','Description et confidentialité','Documents justificatifs','multipart/form-data','name="documents"','multiple'])assert.ok(markup.includes(label),label);
 const submit=async(path,fields,files)=>{
  const form=new FormData();form.set('csrf',a);for(const [key,val] of Object.entries(fields))form.set(key,val);
  for(const [blob,name] of files)form.append('documents',blob,name);
  return worker.fetch(new Request(origin+path,{method:'POST',headers:{cookie:admin,origin},body:form}),env);
 };
 const pdf=new Blob(['%PDF-1.4\nFacture'],{type:'application/pdf'});
 const png=new Blob([Uint8Array.of(137,80,78,71,13,10,26,10)],{type:'image/png'});
 const word=new Blob([Uint8Array.of(80,75,3,4),'word/document.xml'],{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});
 const initialCount=db.prepare('SELECT count(*) n FROM bk_records').get().n;
 const invalid=await submit('/admin/faits/nouveau',{title:'Faux document',member_id:'1'},[[new Blob(['<html>'],{type:'text/html'}),'faux.pdf']]);
 assert.equal(invalid.status,400);
 assert.equal(db.prepare('SELECT count(*) n FROM bk_records').get().n,initialCount);
 const created=await submit('/admin/faits/nouveau',{title:'Fait avec justificatifs',member_id:'1',description:'Description du fait',public:'1'},[[pdf,'Pièce justificative.pdf'],[png,'photo.png'],[word,'rapport.docx']]);
 assert.equal(created.status,303);
 const location=created.headers.get('location');assert.match(location,/^\/admin\/faits\/\d+\?import=ok$/);
 const id=Number(location.match(/faits\/(\d+)/)[1]);
 const media=db.prepare('SELECT * FROM bk_media WHERE record_id=?').all(id);
 assert.equal(media.length,3);assert.ok(media.every(m=>r2.has(m.id)&&m.shared===0&&m.member_id===null));
 const detail=await req(location,admin);assert.equal(detail.status,200);
 const contents=await detail.text();
 assert.match(contents,/Dossier et documents enregistrés/);assert.match(contents,/Pièce justificative.pdf/);assert.match(contents,/\?download=1/);assert.match(contents,/\?view=1/);
 const p=media.find(m=>m.mime==='application/pdf'),w=media.find(m=>m.filename==='rapport.docx');
 const view=await req('/media/'+p.id+'?view=1',admin);assert.equal(view.status,200);assert.match(view.headers.get('content-disposition'),/^inline;/);assert.equal(view.headers.get('content-type'),'application/pdf');
 const download=await req('/media/'+p.id+'?download=1',admin);assert.equal(download.status,200);assert.match(download.headers.get('content-disposition'),/^attachment;/);assert.match(download.headers.get('content-disposition'),/Pi%C3%A8ce%20justificative.pdf/);assert.equal(await download.text(),'%PDF-1.4\nFacture');
 const wordView=await req('/media/'+w.id+'?view=1',admin);assert.equal(wordView.status,200);assert.match(await wordView.text(),/Télécharger le document/);
 assert.equal((await req('/media/'+p.id+'?view=1')).status,401);
 // Even the concerned member with an active subscription cannot obtain private attachments.
 const token='c'.repeat(48),digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token));
 db.prepare('INSERT INTO bk_sessions VALUES(?,?,?,?,?)').run(Buffer.from(digest).toString('hex'),'population',1,'test-doc-csrf',Date.now()+500000);
 const pop='bk_session='+token;
 assert.equal((await req('/media/'+p.id+'?view=1',pop)).status,403);
 assert.equal((await req('/media/'+p.id+'?download=1',pop)).status,403);
 const edit=await req('/admin/faits/'+id+'/modifier',admin);assert.match(await edit.text(),/Documents déjà enregistrés \(3\)/);
 const edited=await submit('/admin/faits/'+id+'/modifier',{title:'Fait complété',member_id:'1',public:'1'},[[pdf,'annexe.pdf']]);
 assert.equal(edited.status,303);
 assert.equal(db.prepare('SELECT count(*) n FROM bk_media WHERE record_id=?').get(id).n,4);
 assert.equal((await req('/admin/faits/'+id+'/archive',admin,{csrf:a})).status,303);
 assert.equal((await req('/media/'+p.id+'?download=1',admin)).status,404);
});

test('Fiche individuelle restructurée : import multiple, galerie et droits de consultation',async()=>{
 db.prepare('DELETE FROM bk_rate').run();
 const login=await req('/login','',{mode:'admin',email:env.ADMIN_EMAIL,password:env.ADMIN_PASSWORD});
 assert.equal(login.status,303);const admin=ck(login),a=await csrf('/admin/dashboard',admin);
 const initial=await req('/admin/population/1',admin);assert.equal(initial.status,200);
 const markup=await initial.text();
 for(const item of ['member-hero','member-jump','Identification et état civil','Biographie enrichie','Relations familiales','Chronologie','Photographies et documents','Administration du compte','name="documents"','multiple','multipart/form-data'])assert.ok(markup.includes(item),item);
 assert.match(markup,/Souvenirs de jeunesse/);
 const upload=async(fields,files,field='documents')=>{
  const form=new FormData();form.set('csrf',a);
  for(const [k,v] of Object.entries(fields))form.set(k,v);
  for(const [blob,name] of files)form.append(field,blob,name);
  return worker.fetch(new Request(origin+'/admin/population/1/upload',{method:'POST',headers:{cookie:admin,origin},body:form}),env);
 };
 const pdf=new Blob(['%PDF-1.4\nIdentité'],{type:'application/pdf'}),png=new Blob([Uint8Array.of(137,80,78,71,13,10,26,10)],{type:'image/png'}),word=new Blob([Uint8Array.of(80,75,3,4),'word/document.xml'],{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});
 const before=db.prepare('SELECT count(*) n FROM bk_media WHERE member_id=1').get().n,beforeR2=r2.size;
 const bad=await upload({},[[pdf,'valide.pdf'],[new Blob(['Not an image']),'fausse.png']]);
 assert.equal(bad.status,400);assert.equal(db.prepare('SELECT count(*) n FROM bk_media WHERE member_id=1').get().n,before);assert.equal(r2.size,beforeR2);
 assert.equal((await upload({},[])).status,400);
 const sixteen=Array.from({length:11},(_,i)=>[pdf,'document-'+i+'.pdf']);
 assert.equal((await upload({},sixteen)).status,400);
 const added=await upload({title:'Justificatifs',shared:'1'},[[pdf,'Acte de naissance.pdf'],[png,'Portrait.png'],[word,'Biographie.docx']]);
 assert.equal(added.status,303);assert.equal(added.headers.get('location'),'/admin/population/1?media=ok#photographies');
 const files=db.prepare("SELECT * FROM bk_media WHERE member_id=1 AND title LIKE 'Justificatifs%'").all();
 assert.equal(files.length,3);assert.ok(files.every(m=>r2.has(m.id)&&!m.record_id));
 const p=files.find(m=>m.mime==='application/pdf'),image=files.find(m=>m.mime==='image/png'),doc=files.find(m=>m.filename==='Biographie.docx');
 assert.equal(p.shared,0);assert.equal(doc.shared,0);assert.equal(image.shared,1);
 const privatePhoto=await upload({title:'Photo privée'},[[png,'Privée.png']],'file');
 assert.equal(privatePhoto.status,303);
 const privateImage=db.prepare("SELECT * FROM bk_media WHERE member_id=1 AND title='Photo privée'").get();assert.equal(privateImage.shared,0);
 const updated=await req('/admin/population/1?media=ok',admin),html=await updated.text();
 assert.match(html,/Les fichiers ont été enregistrés/);assert.match(html,/member-photo-grid/);assert.match(html,/Acte de naissance.pdf/);assert.match(html,/Biographie.docx/);assert.match(html,/Photo privée/);assert.match(html,new RegExp('/media/'+p.id+'\\?view=1'));assert.match(html,new RegExp('/media/'+p.id+'\\?download=1'));
 for(const item of files){const d=await req('/media/'+item.id+'?download=1',admin);assert.equal(d.status,200);assert.match(d.headers.get('content-disposition'),/^attachment;/)}
 assert.equal((await req('/media/'+p.id+'?view=1',admin)).headers.get('content-type'),'application/pdf');
 assert.match(await (await req('/media/'+doc.id+'?view=1',admin)).text(),/Télécharger le document/);
 const session=async id=>{const token=String(id).repeat(48),digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token));db.prepare('INSERT INTO bk_sessions VALUES(?,?,?,?,?)').run(Buffer.from(digest).toString('hex'),'population',id,'test-member-media',Date.now()+500000);return 'bk_session='+token};
 db.prepare("UPDATE bk_members SET expiry=datetime('now','+1 day') WHERE id IN (1,3)").run();
 const owner=await session(1),other=await session(3);
 const ownerProfile=await req('/population/membres/1',owner);assert.equal(ownerProfile.status,200);
 const ownerHtml=await ownerProfile.text();assert.match(ownerHtml,/Portrait.png/);assert.doesNotMatch(ownerHtml,/Acte de naissance.pdf|Biographie.docx|Photo privée|\?download=1|member-documents/);
 assert.equal((await req('/media/'+image.id+'?view=1',owner)).status,200);
 assert.equal((await req('/media/'+image.id+'?download=1',owner)).status,403);
 assert.equal((await req('/media/'+p.id+'?view=1',owner)).status,403);
 assert.equal((await req('/media/'+privateImage.id+'?view=1',owner)).status,403);
 assert.equal((await req('/media/'+image.id+'?view=1',other)).status,403);
 assert.equal((await req('/media/'+image.id+'?view=1')).status,401);
});
