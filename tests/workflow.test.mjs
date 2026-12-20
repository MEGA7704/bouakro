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
// A new person is now always enrolled by a public census and a verified approval.
const createCensused=async(admin,csrfToken,name,familyId)=>{
 const family=db.prepare('SELECT * FROM bk_families WHERE id=?').get(familyId);
 const page=await req('/recensement');const markup=await page.text(),token=markup.match(/name="census_csrf" value="([^"]+)"/)[1];
 const submitted=await req('/recensement',ck(page),{census_csrf:token,name,head:family.head,sex:'Non précisé',residence:'Bouakro',declarant_type:'Pour moi-même',consent:'1'});
 assert.equal(submitted.status,200,await submitted.clone().text());
 const dossier=db.prepare('SELECT * FROM bk_census WHERE name=? ORDER BY created DESC').get(name);
 assert.equal(dossier.status,'pending');
 const decisions=Object.fromEntries(Object.keys(JSON.parse(dossier.data)).map(k=>['decision_'+k,'approved']));
 return req('/admin/recensements/'+dossier.id,admin,{csrf:csrfToken,action:'approve',family_choice:String(familyId),member_choice:'new',family_consent:'1',...decisions});
};

test('Parcours de bout en bout : comptes, membres, relations, abonnements et cotisations',async()=>{
 const home=await req('/');assert.equal(home.status,200);const homeHtml=await home.text();assert.match(homeHtml,/Nom et prénoms du chef de famille/);assert.match(homeHtml,/chef-bouakro-transparent\.png/);assert.match(homeHtml,/KOUAKOU AMANI DENIS/);assert.match(await (await req('/?connexion=admin')).text(),/Adresse électronique/);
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
 const codes=[];for(const name of ['Parent Test','Enfant Test','Tiers Test']){r=await createCensused(admin,a,name,1);assert.equal(r.status,200);codes.push((await r.text()).match(/<h2>([0-9]{3}BK[0-9]{4})<\/h2>/)[1])}
 assert.equal(new Set(codes).size,3);
 assert.equal(db.prepare('select count(*) n from bk_members').get().n,3);assert.match(await (await req('/admin/dashboard',admin)).text(),/Population<\/div><div class="stat">3<\/div>/);
 assert.equal((await req('/admin/population/1/relation',admin,{csrf:a,other:'2',kind:'enfant'})).status,303);
 assert.notEqual((await req('/admin/population/2/relation',admin,{csrf:a,other:'1',kind:'enfant'})).status,303);
 r=await req('/login','',{mode:'population',head:'Chef Test',code:codes[0]},null);assert.equal(r.status,303);const pop=ck(r),p=await csrf('/population/dashboard',pop);
 assert.equal((await req('/population/membres/1',pop)).status,200);
 assert.equal((await req('/population/paiements',pop,{csrf:p,kind:'monthly',reference:'WAVE_TEST_1'})).status,303);
 assert.equal((await req('/population/membres/1',pop)).status,200);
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

test('Relations familiales : types, réciprocité, inférence, confidentialité et suppression',async()=>{
 db.prepare('DELETE FROM bk_rate').run();
 const admin=ck(await req('/login','',{mode:'admin',email:env.ADMIN_EMAIL,password:env.ADMIN_PASSWORD}));
 const a=await csrf('/admin/population/1',admin);
 const add=(id,other,kind,fields={})=>req('/admin/population/'+id+'/relation',admin,{csrf:a,other:String(other),kind,...fields});
 const member=(id)=>req('/admin/population/'+id,admin).then(r=>r.text());
 const create=(name,sex)=>Number(db.prepare('INSERT INTO bk_members(family_id,name,sex,consent) VALUES(1,?,?,1)').run(name,sex).lastInsertRowid);
 const grandma=create('Grand-mère Relations','F'),father=create('Père Relations','M'),daughter=create('Fille Relations','F'),brother=create('Frère Relations','M'),aunt=create('Tante Relations','F'),adopted=create('Adoptif Relations','M');
 assert.equal((await add(father,grandma,'parent',{nature:'biologique',date:'2020-01-01',notes:'Note privée'})).status,303);
 assert.equal((await add(father,daughter,'enfant')).status,303);
 assert.equal((await add(father,brother,'enfant')).status,303);
 assert.equal((await add(grandma,aunt,'enfant')).status,303);
 assert.match(await member(daughter),/>Grand-mère paternelle<\/td>/);
 assert.match(await member(daughter),/>Tante paternelle<\/td>/);
 assert.match(await member(daughter),/>Frère<\/td>/);
 assert.match(await member(father),/>Fille<\/td>/);
 assert.match(await member(grandma),/>Fils<\/td>/);
 assert.match(await member(father),/Note privée/);
 assert.match(await member(daughter),/Déduit de la filiation/);
 assert.notEqual((await add(grandma,daughter,'parent')).status,303);
 assert.notEqual((await add(daughter,daughter,'cousin')).status,303);
 assert.notEqual((await add(daughter,brother,'type_inexistant')).status,303);
 assert.notEqual((await add(daughter,brother,'cousin',{date:'2026-02-31'})).status,303);
 assert.equal((await add(daughter,adopted,'enfant_adoptif',{nature:'legale'})).status,303);
 assert.match(await member(daughter),/>Fils adoptif<\/td>/);
 assert.match(await member(adopted),/>Mère adoptive<\/td>/);
 assert.notEqual((await add(adopted,daughter,'parent_adoptif')).status,303);
 assert.equal(db.prepare("SELECT count(*) n FROM bk_relations WHERE (parent=? AND child=?) OR (parent=? AND child=?)").get(daughter,adopted,adopted,daughter).n,0);
 const graph=await req('/admin/genealogie/'+daughter,admin).then(r=>r.text());assert.match(graph,/Ascendance/);assert.match(graph,/Descendance/);assert.match(graph,/Adoption/);
 assert.equal((await req('/admin/parametres/relations',admin,{csrf:a,label:'Référent familial test',inverse_label:'Protégé familial test'})).status,303);
 const custom=db.prepare("SELECT code FROM bk_relation_types WHERE label='Référent familial test'").get().code;
 assert.equal((await add(daughter,adopted,custom,{nature:'sociale'})).status,303);
 assert.match(await member(adopted),/>Protégé familial test<\/td>/);
 const r=db.prepare("SELECT id FROM bk_family_links WHERE type=?").get('enfant_adoptif');
 assert.equal((await req('/admin/population/'+adopted+'/relation-supprimer',admin,{csrf:a,link_id:String(r.id)})).status,303);
 assert.equal(db.prepare('SELECT id FROM bk_family_links WHERE id=?').get(r.id),undefined);
 assert.doesNotMatch(await member(daughter),/>Fils adoptif<\/td>/);
 // No extra relationship can create an authorized path to a third party.
 db.prepare("UPDATE bk_members SET expiry=datetime('now','+1 day') WHERE id=?").run(daughter);
 // Session token must match the app's 48-hex cookie format.
 const validToken='ab'.repeat(24),validDigest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(validToken));
 db.prepare('INSERT INTO bk_sessions VALUES(?,?,?,?,?)').run(Buffer.from(validDigest).toString('hex'),'population',daughter,'relation-csrf',Date.now()+500000);
 const pop='bk_session='+validToken;
 assert.equal((await req('/population/membres/'+daughter,pop)).status,200);
 assert.equal((await req('/population/membres/'+adopted,pop)).status,403);
 assert.equal((await req('/population/membres/'+daughter+'/relation',pop,{csrf:'relation-csrf',other:String(adopted),kind:'enfant'})).status,403);
 assert.doesNotMatch(await req('/population/membres/'+daughter,pop).then(r=>r.text()),/Protégé familial test|Référent familial test|Note privée/);
});
test('Migration 0003 : additive et réexécutable sur une base existante',()=>{
 const oldDb=new DatabaseSync(':memory:');
 for(const file of ['0001_initial.sql','0002_familles.sql'])oldDb.exec(fs.readFileSync(new URL('../migrations/'+file,import.meta.url),'utf8'));
 oldDb.exec("INSERT INTO bk_families(name,head) VALUES('Famille ancienne','Chef');INSERT INTO bk_members(family_id,name) VALUES(1,'Parent'),(1,'Enfant');INSERT INTO bk_relations VALUES(1,2,'parent');");
 const migration=fs.readFileSync(new URL('../migrations/0003_relations_familiales.sql',import.meta.url),'utf8');oldDb.exec(migration);oldDb.exec(migration);
 assert.equal(oldDb.prepare('SELECT count(*) n FROM bk_relations').get().n,1);
 assert.equal(oldDb.prepare('SELECT count(*) n FROM bk_members').get().n,2);
 assert.equal(oldDb.prepare('SELECT count(*) n FROM bk_family_links').get().n,0);
 oldDb.close();
});

test('Fiche famille professionnelle : création, modification, impression et membres',async()=>{
 db.prepare('DELETE FROM bk_rate').run();
 const admin=ck(await req('/login','',{mode:'admin',email:env.ADMIN_EMAIL,password:env.ADMIN_PASSWORD}));
 const create=await req('/admin/familles/nouveau',admin);
 assert.equal(create.status,200);
 const html=await create.text();
 for(const item of ['family-sheet-banner','family-form-grid','Identification et coordonnées','Histoire et patrimoine familial','family-members','Aucun membre rattaché','action="/admin/familles"','Enregistrer la famille'])assert.ok(html.includes(item),item);
 const token=await csrf('/admin/familles/nouveau',admin);
 assert.equal((await req('/admin/familles',admin,{csrf:token,name:'Famille Présentation',head:'Chef Exemple',neighborhood:'Quartier',contact:'0700000000',history:'Premier paragraphe.\nDeuxième paragraphe.'})).status,303);
 const id=db.prepare("SELECT id FROM bk_families WHERE name='Famille Présentation'").get().id;
 db.prepare("INSERT INTO bk_members(family_id,name,sex,status) VALUES(?, 'Membre Exemple','F','Vivant')").run(id);
 const edit=await req('/admin/familles/'+id+'/modifier',admin);assert.equal(edit.status,200);
 const markup=await edit.text();
 for(const item of ['action="/admin/familles/'+id+'/modifier"','family-print-summary','Famille Présentation','Membre Exemple','Deuxième paragraphe.','/admin/population/nouveau?family='+id,'Imprimer / PDF'])assert.ok(markup.includes(item),item);
 assert.equal((await req('/admin/familles/'+id+'/modifier',admin,{csrf:token,name:'Famille Présentation modifiée',head:'Chef Exemple',neighborhood:'Quartier B',contact:'0700000000',history:'Texte historique modifié.'})).status,303);
 assert.equal(db.prepare('SELECT history FROM bk_families WHERE id=?').get(id).history,'Texte historique modifié.');
 assert.equal(db.prepare('SELECT count(*) n FROM bk_members WHERE family_id=?').get(id).n,1);
 assert.equal((await req('/admin/familles/999999/modifier',admin,{csrf:token,name:'Inconnue',head:'Inconnu'})).status,404);
 assert.equal((await req('/admin/familles/'+id+'/modifier',admin,{csrf:token,name:'',head:'Chef'})).status,400);
});

test('Connexion Population : tolérance de saisie, aide, secret inchangé et contrôle des accès',async()=>{
 db.prepare('DELETE FROM bk_rate').run();
 const admin=ck(await req('/login','',{mode:'admin',email:env.ADMIN_EMAIL,password:env.ADMIN_PASSWORD}));
 const a=await csrf('/admin/dashboard',admin);
 const famId=Number(db.prepare("INSERT INTO bk_families(name,head) VALUES(?,?)").run('Famille Connexion',"N’Guessan Kouamé-Jean").lastInsertRowid);
 const create=await createCensused(admin,a,'Membre Connexion',famId);
 assert.equal(create.status,200);
 const creation=await create.text(),code=creation.match(/<h2>([0-9]{3}BK[0-9]{4})<\/h2>/)[1];
 assert.match(creation,/Nom du chef à saisir/);
 assert.ok(creation.includes('N’Guessan Kouamé-Jean'));
 const member=db.prepare("SELECT id,code_hash FROM bk_members WHERE family_id=?").get(famId);
 const login=(head,code)=>req('/login','',{mode:'population',head,code});
 const format=code.slice(0,3)+' - bk - '+code.slice(5);
 let response=await login("  N'GUESSAN  KOUAME – JEAN  ",format);
 assert.equal(response.status,303);
 const pop=ck(response);
 assert.equal((await req('/population/dashboard',pop)).status,200);
 // A valid login does not remove subscription requirements or membership restrictions.
 assert.equal((await req('/population/membres/'+member.id,pop)).status,200);
 assert.equal((await req('/admin/population/'+member.id,pop)).status,403);
 assert.equal((await login('Un autre chef',code)).status,401);
 response=await login("N’Guessan Kouamé-Jean",'BK-M-000001');
 assert.equal(response.status,401);
 const failure=await response.text();
 assert.match(failure,/Identifiants incorrects/);
 assert.match(failure,/data-password-toggle="member-code"/);
 assert.match(failure,/matricule BK-M/);
 assert.doesNotMatch(failure,/BK-M-000001/);
 assert.doesNotMatch(failure,new RegExp(member.code_hash));
 assert.equal((await login("N’Guessan Kouamé-Jean",code.slice(0,-1)+'x')).status,401);
 // All equivalent variants of the family head share the same rate limit.
 const {createHmac}=await import('node:crypto');
 const key='login:family:'+createHmac('sha256',env.CODE_PEPPER).update("n'guessan kouame-jean").digest('hex');
 assert.ok(db.prepare('SELECT attempts FROM bk_rate WHERE key=?').get(key).attempts>=1);
 db.prepare('INSERT OR REPLACE INTO bk_rate VALUES(?,?,?)').run(key,Math.floor(Date.now()/900000),50);
 assert.equal((await login("N’Guessan Kouamé – Jean",code)).status,429);
 db.prepare('DELETE FROM bk_rate').run();
 // Family archive remains a hard stop.
 db.prepare('UPDATE bk_families SET archived=1 WHERE id=?').run(famId);
 assert.equal((await login("N’Guessan Kouamé-Jean",code)).status,401);
 db.prepare('UPDATE bk_families SET archived=0 WHERE id=?').run(famId);
 const profile=await req('/admin/population/'+member.id,admin).then(r=>r.text());
 assert.match(profile,/Chef de famille à saisir/);
 assert.match(profile,/Enregistré — non consultable/);
 assert.doesNotMatch(profile,new RegExp(member.code_hash));
 assert.doesNotMatch(profile,new RegExp(code));
 assert.equal(db.prepare('SELECT code_hash FROM bk_members WHERE id=?').get(member.id).code_hash,member.code_hash);
});

test('Connexion par matricule et diagnostic administratif sans réinitialisation du code',async()=>{
 db.prepare('DELETE FROM bk_rate').run();
 const admin=ck(await req('/login','',{mode:'admin',email:env.ADMIN_EMAIL,password:env.ADMIN_PASSWORD}));
 const a=await csrf('/admin/dashboard',admin);
 const famId=Number(db.prepare("INSERT INTO bk_families(name,head) VALUES(?,?)").run('Famille Diagnostic','Chef Diagnostic').lastInsertRowid);
 const created=await createCensused(admin,a,'Membre Diagnostic',famId);
 assert.equal(created.status,200);
 const code=(await created.text()).match(/<h2>([0-9]{3}BK[0-9]{4})<\/h2>/)[1],m=db.prepare('SELECT id,code_hash FROM bk_members WHERE family_id=?').get(famId);
 const id='BK-M-'+String(m.id).padStart(6,'0'),login=(head,code)=>req('/login','',{mode:'population',head,code});
 const correct=await login(id,code);
 assert.equal(correct.status,303);
 assert.equal(correct.headers.get('location'),'/population/dashboard');
 const pop=ck(correct);
 assert.equal((await login('Chef Diagnostic',code)).status,303);
 assert.equal((await login('',code)).status,401);
 assert.equal((await login('BK-M-999999',code)).status,401);
 assert.equal((await login(id,code.slice(0,-1)+'x')).status,401);
 const endpoint='/admin/population/'+m.id+'/verifier-code';
 const check=await req(endpoint,admin,{csrf:a,verification_code:code});assert.equal(check.status,200);
 const checkHTML=await check.text();assert.match(checkHTML,/Code reconnu pour ce membre/);assert.doesNotMatch(checkHTML,new RegExp(code));assert.doesNotMatch(checkHTML,new RegExp(m.code_hash));
 const bad=await req(endpoint,admin,{csrf:a,verification_code:code.slice(0,-1)+'x'});assert.match(await bad.text(),/Format du code invalide/);
 const replacement=code.slice(0,-1)+(code.endsWith('0')?'1':'0');
 const invalid=await req(endpoint,admin,{csrf:a,verification_code:replacement});assert.match(await invalid.text(),/Code non reconnu pour ce membre/);
 const p=await csrf('/population/dashboard',pop);
 assert.equal((await req(endpoint,pop,{csrf:p,verification_code:code})).status,403);
 assert.equal((await req(endpoint,admin,{csrf:'bad',verification_code:code})).status,403);
 assert.equal(db.prepare('SELECT code_hash FROM bk_members WHERE id=?').get(m.id).code_hash,m.code_hash);
 assert.equal((await req('/population/dashboard',pop)).status,200);
 // The family limit is shared for both identifiers (no bypass by matricule).
 const {createHmac}=await import('node:crypto');
 const key='login:family:'+createHmac('sha256',env.CODE_PEPPER).update('chef diagnostic').digest('hex');
 db.prepare('INSERT OR REPLACE INTO bk_rate VALUES(?,?,?)').run(key,Math.floor(Date.now()/900000),50);
 assert.equal((await login(id,code)).status,429);
 db.prepare('DELETE FROM bk_rate').run();
 db.prepare('UPDATE bk_families SET archived=1 WHERE id=?').run(famId);
 assert.equal((await login(id,code)).status,401);
 assert.equal((await req('/admin/population/'+m.id+'/code',admin,{csrf:a})).status,403);
 const archived=await req(endpoint,admin,{csrf:a,verification_code:code});
 assert.match(await archived.text(),/Archivée — connexion refusée/);
 db.prepare('UPDATE bk_families SET archived=0 WHERE id=?').run(famId);
 assert.equal((await login(id,code)).status,303);
});

test('Histoire de Diabo : document public intégral, navigation, publications existantes et confidentialité',async()=>{
 const existing=db.prepare("INSERT INTO bk_records(module,title,description,public) VALUES('histoire','Publication historique existante','Une publication publique à conserver',1)").run().lastInsertRowid;
 const privateRecord=db.prepare("INSERT INTO bk_records(module,title,description,public) VALUES('histoire','HISTOIRE CONFIDENTIELLE TEST','Ne doit pas être divulgué',0)").run().lastInsertRowid;
 const archived=db.prepare("INSERT INTO bk_records(module,title,description,public,archived) VALUES('histoire','HISTOIRE ARCHIVEE TEST','Ne doit pas être affiché',1,1)").run().lastInsertRowid;
 try{
  const r=await req('/histoire');assert.equal(r.status,200);const markup=await r.text();
  assert.match(markup,/L’HISTOIRE DE DIABO/);assert.match(markup,/LA\s+LEGENDE\s+BAOULE/);
  for(const chapter of Array.from({length:8},(_,i)=>'chapitre-'+(i+1))){
   assert.equal((markup.match(new RegExp('id="'+chapter+'"','g'))||[]).length,1);assert.match(markup,new RegExp('href="#'+chapter+'"'));
  }
  assert.match(markup,/Mian Akra/);assert.match(markup,/KOUAKOU\s+AMANI\s+DENI/);assert.match(markup,/61-16 du 03 Janvier 1961/);assert.doesNotMatch(markup,/Des origines du peuple Gblo à la naissance de Diabo|&amp;#x20;|&amp;#xA0;/i);
  assert.match(markup,/Autres publications historiques/);assert.match(markup,/Une publication publique à conserver/);
  assert.doesNotMatch(markup,/HISTOIRE CONFIDENTIELLE TEST|HISTOIRE ARCHIVEE TEST/);
  const detail=await req('/histoire/'+existing);assert.equal(detail.status,200);const detailHTML=await detail.text();assert.match(detailHTML,/Publication historique existante/);assert.doesNotMatch(detailHTML,/id="history-title"/);
  assert.doesNotMatch(await (await req('/histoire/'+privateRecord)).text(),/Ne doit pas être divulgué/);
  assert.doesNotMatch(await (await req('/evenements')).text(),/id="history-title"/);
 }finally{db.prepare('DELETE FROM bk_records WHERE id IN (?,?,?)').run(existing,privateRecord,archived)}
});

test('Éditeur historique : accès administrateur, sauvegarde D1, rendu sûr et protection des modifications concurrentes',async()=>{
 const key='bk:public:history-article:v1315';
 db.prepare('DELETE FROM bk_settings WHERE key=?').run(key);
 db.exec('DELETE FROM bk_rate');
 assert.equal((await req('/admin/histoire/article')).status,401);
 const login=await req('/login','',{mode:'admin',email:env.ADMIN_EMAIL,password:env.ADMIN_PASSWORD});assert.equal(login.status,303);
 const admin=ck(login);
 assert.match(await (await req('/admin/histoire',admin)).text(),/Modifier l’article/);
 const editor=await req('/admin/histoire/article',admin);assert.equal(editor.status,200);const markup=await editor.text();
 assert.match(markup,/Enregistrer et publier/);assert.equal((markup.match(/name="section_body_\d+"/g)||[]).length,8);
 const decode=s=>s.replace(/&(?:amp|lt|gt|quot|#39);/g,x=>({'&amp;':'&','&lt;':'<','&gt;':'>','&quot;':'"','&#39;':"'"}[x]));
 const input=name=>decode(markup.match(new RegExp('name="'+name+'"[^>]*value="([^"]*)"'))[1]);
 const body=i=>decode(markup.match(new RegExp('name="section_body_'+i+'"[^>]*>([\\s\\S]*?)</textarea>'))[1]);
 const fields={csrf:input('csrf'),revision:input('revision'),article_title:'Histoire de Diabo — édition de test',article_subtitle:input('article_subtitle')};
 for(let i=0;i<8;i++){fields['section_title_'+i]=input('section_title_'+i);fields['section_body_'+i]=body(i);}
 const source=(await import('node:fs/promises')).readFile(new URL('../HISTOIRE-SOURCE.md',import.meta.url),'utf8');
 const nonempty=txt=>txt.split(/\r?\n/).filter(line=>line.trim());
 assert.deepEqual(nonempty(Array.from({length:8},(_,i)=>fields['section_title_'+i]+'\n'+fields['section_body_'+i]).join('\n')),nonempty(await source));
 assert.match(body(0),/royaume Denkyira/);
 assert.match(body(4),/Akrakro/);
 const initial=await (await req('/histoire')).text();assert.doesNotMatch(initial,/À propos de ce récit|vérification documentaire indépendante|history-notice/);
 fields.section_title_1='Chapitre modifié';
 fields.section_body_0+='\n\n**Ajout de test**\n\n<script>alert(1)</script>\n\n### Sous-titre de test\n\n- Premier élément';
 try{
  assert.equal((await req('/admin/histoire/article','',fields)).status,401);
  assert.equal((await req('/admin/histoire/article',admin,{...fields,csrf:'incorrect'})).status,403);
  assert.equal((await req('/admin/histoire/article',admin,{...fields,section_body_0:''})).status,400);
  assert.equal(db.prepare('SELECT value FROM bk_settings WHERE key=?').get(key),undefined);
  const saved=await req('/admin/histoire/article',admin,fields);assert.equal(saved.status,303,await saved.clone().text());
  const value=JSON.parse(db.prepare('SELECT value FROM bk_settings WHERE key=?').get(key).value);
  assert.equal(value.title,fields.article_title);assert.equal(value.sections[0].body,fields.section_body_0);
  const publicPage=await (await req('/histoire')).text();
  assert.match(publicPage,/Histoire de Diabo — édition de test/);assert.match(publicPage,/<strong>Ajout de test<\/strong>/);assert.match(publicPage,/<h3>Sous-titre de test<\/h3>/);assert.match(publicPage,/<li>Premier élément<\/li>/);
  assert.match(publicPage,/&lt;script&gt;alert\(1\)&lt;\/script&gt;/);assert.doesNotMatch(publicPage,/<script>alert\(1\)/);
  assert.match(publicPage,/href="#chapitre-2">Chapitre modifié/);
  assert.match(publicPage,/61-16 du 03 Janvier 1961/);
  assert.match(await (await req('/admin/histoire/article?saved=1',admin)).text(),/L’article a été enregistré et publié/);
  assert.equal((await req('/admin/histoire/article',admin,fields)).status,409);
  const fresh=await (await req('/admin/histoire/article',admin)).text();
  const revision=fresh.match(/name="revision" value="([^"]+)"/)[1];
  const updated=await req('/admin/histoire/article',admin,{...fields,revision,article_title:'Deuxième édition test'});assert.equal(updated.status,303);
  assert.match(await (await req('/histoire')).text(),/Deuxième édition test/);
 }finally{db.prepare('DELETE FROM bk_settings WHERE key=?').run(key);}
});

test('V1.3.15 : remplacement de l’ancien article D1 sans suppression de sa sauvegarde',async()=>{
 const old='bk:public:history-article',current='bk:public:history-article:v1315';
 db.prepare('DELETE FROM bk_settings WHERE key IN (?,?)').run(old,current);
 const previous=JSON.stringify({title:'ANCIEN ARTICLE ENREGISTRÉ',subtitle:'Ancien document',sections:[]});
 db.prepare('INSERT INTO bk_settings(key,value) VALUES(?,?)').run(old,previous);
 try{
  const page=await req('/histoire');assert.equal(page.status,200);const html=await page.text();
  assert.match(html,/LA\s+LEGENDE\s+BAOULE/);assert.doesNotMatch(html,/ANCIEN ARTICLE ENREGISTRÉ/);
  assert.equal(db.prepare('SELECT value FROM bk_settings WHERE key=?').get(old).value,previous);
  assert.equal(db.prepare('SELECT value FROM bk_settings WHERE key=?').get(current),undefined);
 }finally{db.prepare('DELETE FROM bk_settings WHERE key=?').run(old)}
});

test('V1.3.16 : inscription exclusivement par recensement, droits individuels et rectification/archivage',async()=>{
 db.exec('DELETE FROM bk_rate');
 const admin=ck(await req('/login','',{mode:'admin',email:env.ADMIN_EMAIL,password:env.ADMIN_PASSWORD})),a=await csrf('/admin/dashboard',admin);
 const familyId=Number(db.prepare("INSERT INTO bk_families(name,head) VALUES(?,?)").run('Famille Permissions','Chef Permissions').lastInsertRowid);
 const count=db.prepare('SELECT count(*) n FROM bk_members').get().n;
 assert.equal((await req('/admin/population/nouveau',admin)).headers.get('location'),'/recensement');
 assert.equal((await req('/admin/population/nouveau',admin,{csrf:a,name:'Intrus',family_id:String(familyId)})).status,409);
 assert.equal(db.prepare('SELECT count(*) n FROM bk_members').get().n,count);
 const created=await createCensused(admin,a,'Recensé Permissions',familyId);
 assert.equal(created.status,200,await created.clone().text());
 const code=(await created.text()).match(/<h2>([0-9]{3}BK[0-9]{4})<\/h2>/)[1];
 const m=db.prepare('SELECT * FROM bk_members WHERE family_id=?').get(familyId),d=db.prepare('SELECT * FROM bk_census WHERE member_id=?').get(m.id);
 assert.equal(d.status,'approved');assert.ok(!m.expiry);
 const login=await req('/login','',{mode:'population',head:refForTest(m.id),code});assert.equal(login.status,303);
 const pop=ck(login),p=await csrf('/population/dashboard',pop),self='/population/mes-informations',permissions='/admin/population/'+m.id+'/permissions',dossier='/admin/recensements/'+d.id;
 assert.equal((await req('/population/membres/'+m.id,pop)).status,200);
 assert.equal((await req(self,pop)).status,200);
 assert.equal((await req(self,pop,{csrf:p,phone:'0102030405'})).status,403);
 assert.equal((await req('/admin/parametres/permissions',admin)).status,200);
 assert.equal((await req('/admin/parametres/permissions',admin,{csrf:a,permission:'phone'})).status,303);
 assert.equal((await req(permissions,admin)).status,200);
 assert.equal((await req(self,pop,{csrf:p,phone:'0102030405'})).status,303);
 assert.equal(db.prepare('SELECT phone FROM bk_members WHERE id=?').get(m.id).phone,'0102030405');
 assert.equal((await req(self,pop,{csrf:p,name:'Nom interdit'})).status,403);
 assert.equal((await req(self,pop,{csrf:p,phone:'0102030405',family_id:'1'})).status,403);
 assert.equal((await req(permissions,pop,{csrf:p,permission:'residence'})).status,403);
 assert.equal((await req(permissions,admin,{csrf:a,permission:'residence'})).status,303);
 assert.equal((await req(self,pop,{csrf:p,phone:'0200000000'})).status,403);
 assert.equal((await req(self,pop,{csrf:p,residence:'Diabo'})).status,303);
 assert.equal(db.prepare('SELECT residence FROM bk_members WHERE id=?').get(m.id).residence,'Diabo');
 assert.equal((await req(dossier+'/modifier',admin)).status,200);
 assert.equal((await req(dossier+'/modifier',admin,{csrf:a,phone:'0700000000'})).status,303);
 assert.equal(db.prepare('SELECT phone FROM bk_members WHERE id=?').get(m.id).phone,'0700000000');
 assert.ok(db.prepare('SELECT value FROM bk_settings WHERE key=?').get('bk:census:original:'+d.id));
 assert.match(await (await req(self,pop)).text(),/0700000000/);
 assert.equal((await req(dossier+'/archive',admin,{csrf:a})).status,303);
 assert.equal((await req(dossier,admin)).status,404);
 assert.match(await (await req('/admin/archives',admin)).text(),/Recensé Permissions/);
 assert.equal((await req('/admin/archives/'+d.id,admin,{csrf:a,type:'recensement'})).status,303);
 assert.equal((await req(dossier,admin)).status,200);
 assert.equal((await req('/admin/familles/'+familyId+'/archive',admin,{csrf:a})).status,409);
 assert.equal((await req('/admin/population/'+m.id+'/archive',admin,{csrf:a})).status,303);
 assert.equal((await req(self,pop)).status,401);
 assert.equal((await req('/admin/familles/'+familyId+'/archive',admin,{csrf:a})).status,303);
 assert.equal((await req('/admin/archives/'+m.id,admin,{csrf:a,type:'membre'})).status,400);
 assert.equal((await req('/admin/archives/'+familyId,admin,{csrf:a,type:'famille'})).status,303);
 assert.equal((await req('/admin/archives/'+m.id,admin,{csrf:a,type:'membre'})).status,303);
 db.prepare('DELETE FROM bk_settings WHERE key=?').run('bk:profile:permissions:default');
});
function refForTest(id){return 'BK-M-'+String(id).padStart(6,'0')}

test('V1.3.16 : gestion des fichiers, des cotisations, des paiements et de l’article principal',async()=>{
 db.exec('DELETE FROM bk_rate');
 const admin=ck(await req('/login','',{mode:'admin',email:env.ADMIN_EMAIL,password:env.ADMIN_PASSWORD})),a=await csrf('/admin/dashboard',admin);
 const member=db.prepare('SELECT id FROM bk_members WHERE archived=0 LIMIT 1').get();
 const mid='a'.repeat(48);
 db.prepare("INSERT INTO bk_media(id,member_id,title,filename,mime,bytes) VALUES(?,?,?,?,?,?)").run(mid,member.id,'Fichier test','test.pdf','application/pdf',20);
 r2.set(mid,new Uint8Array([37,80,68,70,45]));
 assert.equal((await req('/admin/gestion-media/'+mid,admin,{csrf:a,title:'Document corrigé'})).status,303);
 assert.equal(db.prepare('SELECT title FROM bk_media WHERE id=?').get(mid).title,'Document corrigé');
 assert.equal((await req('/admin/gestion-media/'+mid+'/archive',admin,{csrf:a})).status,303);
 assert.equal((await req('/media/'+mid,admin)).status,404);
 assert.equal((await req('/admin/archives/'+mid,admin,{csrf:a,type:'media'})).status,303);
 assert.equal((await req('/media/'+mid,admin)).status,200);
 const campaign=Number(db.prepare("INSERT INTO bk_campaigns(title,amount) VALUES('Collecte test',1000)").run().lastInsertRowid);
 assert.equal((await req('/admin/cotisations/'+campaign+'/modifier',admin,{csrf:a,title:'Collecte corrigée',amount:'1500',target:'8000'})).status,303);
 assert.equal(db.prepare('SELECT amount FROM bk_campaigns WHERE id=?').get(campaign).amount,1500);
 const pay=Number(db.prepare("INSERT INTO bk_payments(member_id,kind,campaign_id,amount,reference) VALUES(?,'contribution',?,1500,'V1316-TEST')").run(member.id,campaign).lastInsertRowid);
 assert.equal((await req('/admin/cotisations/'+campaign+'/supprimer',admin,{csrf:a})).status,409);
 assert.equal((await req('/admin/paiements/'+pay+'/modifier',admin,{csrf:a,reference:'V1316-TEST-CORRIGE',note:'Correction'})).status,303);
 assert.equal((await req('/admin/paiements/'+pay+'/supprimer',admin,{csrf:a})).status,303);
 assert.equal((await req('/admin/cotisations/'+campaign+'/supprimer',admin,{csrf:a})).status,303);
 const confirmed=db.prepare("SELECT id FROM bk_payments WHERE status='confirmed' LIMIT 1").get();
 assert.equal((await req('/admin/paiements/'+confirmed.id+'/supprimer',admin,{csrf:a})).status,409);
 assert.equal((await req('/admin/histoire/article/archiver',admin,{csrf:a})).status,303);
 assert.doesNotMatch(await (await req('/histoire')).text(),/id="history-title"/);
 assert.equal((await req('/admin/histoire/article/restaurer',admin,{csrf:a})).status,303);
 assert.match(await (await req('/histoire')).text(),/id="history-title"/);
});

test('V1.4.0 : tableau de bord, registre paginé, sections spécifiques, vue du village, export et rectification sensible',async()=>{
 db.exec('DELETE FROM bk_rate');
 const admin=ck(await req('/login','',{mode:'admin',email:env.ADMIN_EMAIL,password:env.ADMIN_PASSWORD})),a=await csrf('/admin/dashboard',admin);
 assert.match(await (await req('/admin/dashboard',admin)).text(),/Population validée/);
 const familyId=Number(db.prepare("INSERT INTO bk_families(name,head) VALUES(?,?)").run('Famille V140','Chef V140').lastInsertRowid);
 const created=await createCensused(admin,a,'Recensé V140',familyId);assert.equal(created.status,200);
 const code=(await created.text()).match(/<h2>([0-9]{3}BK[0-9]{4})<\/h2>/)[1],m=db.prepare('SELECT * FROM bk_members WHERE family_id=?').get(familyId);
 const listing=await req('/admin/population?q=Recensé+V140&taille=10',admin);assert.equal(listing.status,200);assert.match(await listing.text(),/Recensé V140/);
 const csv=await req('/admin/population?export=csv&q=Recensé+V140',admin);assert.equal(csv.status,200);assert.match(csv.headers.get('content-type'),/text\/csv/);assert.match(await csv.text(),/Recensé V140/);
 assert.equal((await req('/admin/population?export=csv')).status,401);
 assert.equal((await req('/admin/vue-village',admin,{csrf:a,presentation:'Présentation V140',limites:'Limites déclaratives'})).status,303);
 assert.match(await (await req('/vue-village')).text(),/Présentation V140/);assert.doesNotMatch(await (await req('/')).text(),/Présentation V140/);
 const infra=await req('/admin/infrastructures/nouveau',admin,{csrf:a,title:'Pompe V140',category:'Pompe hydraulique',status:'Fonctionnelle',meta_gps:'7.7, -5.1',meta_capacite:'1000 litres'});assert.equal(infra.status,303);
 assert.match(await (await req(infra.headers.get('location'),admin)).text(),/1000 litres/);
 const report=await req('/admin/rapports?type=infrastructures&export=csv',admin);assert.equal(report.status,200);assert.match(await report.text(),/Pompe V140/);
 const project=await req('/admin/projets/nouveau',admin,{csrf:a,title:'Projet V140',public:'1',meta_vote:'Projet à voter',meta_objectifs:'Objectifs V140',meta_avancement:'25'});assert.equal(project.status,303);
 const pp=project.headers.get('location').replace('/admin/','/population/'),publicPath=pp.replace('/population','');
 assert.match((await req(publicPath)).headers.get('location'),/retour/);
 const pop=ck(await req('/login','',{mode:'population',head:refForTest(m.id),code})),p=await csrf('/population/dashboard',pop);
 assert.match(await (await req(pp,pop)).text(),/Donnez votre avis/);
 assert.equal((await req(pp+'/vote',pop,{csrf:p,vote:'accord'})).status,303);
 assert.equal((await req(pp+'/vote',pop,{csrf:p,vote:'regret'})).status,409);
 assert.match(await (await req(project.headers.get('location'),admin)).text(),/Consultation des recensés/);
 assert.equal((await req('/population/assistance',pop,{csrf:p,title:'Aide V140',description:'Demande privée'})).status,303);
 assert.match(await (await req('/population/assistance',pop)).text(),/Aide V140/);
 assert.match(await (await req('/admin/solidarite',admin)).text(),/Aide V140/);assert.doesNotMatch(await (await req('/')).text(),/Aide V140/);
 assert.equal((await req('/admin/population/'+m.id+'/permissions',admin,{csrf:a,permission:'marital'})).status,303);
 const change=await req('/population/mes-informations',pop,{csrf:p,marital:'Marié(e)'});assert.equal(change.status,303,await change.clone().text());assert.equal(db.prepare('SELECT marital FROM bk_members WHERE id=?').get(m.id).marital,m.marital);
 assert.equal((await req('/admin/rectifications/'+m.id,admin,{csrf:a,action:'approve'})).status,303);
 assert.equal(db.prepare('SELECT marital FROM bk_members WHERE id=?').get(m.id).marital,'Marié(e)');
 assert.equal((await req('/admin/rectifications',pop)).status,403);
 const page=await req('/recensement');const token=(await page.text()).match(/name="census_csrf" value="([^"]+)"/)[1];
 const submitted=await req('/recensement',ck(page),{census_csrf:token,name:'Dossier Complément V140',head:'Chef V140',sex:'Non précisé',residence:'Bouakro',declarant_type:'Pour moi-même',consent:'1'});assert.equal(submitted.status,200);
 const d=db.prepare("SELECT * FROM bk_census WHERE name='Dossier Complément V140'").get();
 assert.equal((await req('/admin/recensements/'+d.id,admin,{csrf:a,action:'complement',note:'Motif privé V140'})).status,303);
 assert.match(await (await req('/admin/recensements?status=complement',admin)).text(),/Dossier Complément V140/);
 const tracking=await req('/recensement/suivi');const ct=(await tracking.text()).match(/name="census_csrf" value="([^"]+)"/)[1];
 const tracked=await req('/recensement/suivi',ck(tracking),{census_csrf:ct,census_action:'track',reference:'REC-'+d.id.slice(0,12)});assert.equal(tracked.status,200);
 const trackingText=await tracked.text();assert.match(trackingText,/À compléter/);assert.doesNotMatch(trackingText,/Motif privé V140/);
});

test('V1.4.0 : journal financier, contrôle, référence unique, annulation non destructive',async()=>{
 db.exec('DELETE FROM bk_rate');
 const admin=ck(await req('/login','',{mode:'admin',email:env.ADMIN_EMAIL,password:env.ADMIN_PASSWORD})),a=await csrf('/admin/dashboard',admin),path='/admin/tresorerie/journal';
 assert.equal((await req(path)).status,401);
 const entry={csrf:a,action:'create',reference:'MANUEL-V140',account:'Caisse principale',kind:'recette',amount:'2500',date:'2026-12-16',label:'Don manuel'};
 assert.equal((await req(path,admin,entry)).status,303);
 assert.equal((await req(path,admin,entry)).status,409);
 assert.equal((await req(path,admin,{csrf:a,action:'confirm',reference:entry.reference})).status,303);
 assert.equal((await req(path,admin,{csrf:a,action:'confirm',reference:entry.reference})).status,409);
 const ann={csrf:a,action:'reverse',reference:entry.reference,reason:'Erreur de saisie'};
 assert.equal((await req(path,admin,ann)).status,303);assert.equal((await req(path,admin,ann)).status,409);
 const report=await req(path+'?export=csv&account=Caisse+principale',admin);assert.equal(report.status,200);
 const data=await report.text();assert.match(data,/REV-MANUEL-V140/);assert.match(data,/Don manuel/);
 assert.equal(JSON.parse(db.prepare('SELECT value FROM bk_settings WHERE key=?').get('bk:treasury:MANUEL-V140').value).status,'confirmed');
});

test('V1.4.1 : accueil invité et connecté, menu adapté au rôle, retour du recensement et déconnexion explicite',async()=>{
 db.exec('DELETE FROM bk_rate');
 const visitor=await req('/');assert.equal(visitor.status,200);
 const guest=await visitor.text();assert.match(guest,/href="\/recensement"[^>]*>Recensement</);assert.match(guest,/action="\/login"/);assert.doesNotMatch(guest,/href="\/(vue-village|projets|courriers|assistance)(?:\/[^"]*)?"/);assert.doesNotMatch(guest,/action="\/logout"|<aside>/);
 const census=await req('/recensement');assert.equal(census.status,200);assert.match(await census.text(),/href="\/">Accueil</);
 const admin=ck(await req('/login','',{mode:'admin',email:env.ADMIN_EMAIL,password:env.ADMIN_PASSWORD})),a=await csrf('/admin/dashboard',admin);
 const redirectHome=await req('/',admin);assert.equal(redirectHome.status,303);assert.equal(redirectHome.headers.get('location'),'/admin/dashboard');const adminHome=await req('/admin/dashboard',admin);assert.equal(adminHome.status,200);assert.equal(adminHome.headers.get('set-cookie'),null);
 const ah=await adminHome.text();assert.match(ah,/<nav class="portal-nav" aria-label="Menu principal">/);assert.doesNotMatch(ah,/<aside>/);assert.match(ah,/href="\/admin\/recensements"/);assert.match(ah,/href="\/admin\/dashboard"/);assert.doesNotMatch(ah,/href="\/">Accueil</);assert.match(ah,/action="\/logout"/);assert.doesNotMatch(ah,/action="\/login"/);
 assert.doesNotMatch(ah,/landing-institutional|connected-institutional|hero-chief-message|chef-bouakro-transparent|Mot du chef du village/);assert.match(ah,/connected-home-services/);
 const adminCensus=await req('/recensement',admin);assert.equal(adminCensus.status,200);assert.doesNotMatch(adminCensus.headers.get('set-cookie'),/bk_session=/);assert.match(await adminCensus.text(),/href="\/">Accueil</);
 assert.equal((await req('/',admin)).headers.get('location'),'/admin/dashboard');
 assert.equal((await req('/admin/dashboard',admin)).status,200);
 const fam=Number(db.prepare("INSERT INTO bk_families(name,head) VALUES(?,?)").run('Famille Navigation V141','Chef Navigation V141').lastInsertRowid);
 const created=await createCensused(admin,a,'Recensé Navigation V141',fam);assert.equal(created.status,200);
 const code=(await created.text()).match(/<h2>([0-9]{3}BK[0-9]{4})<\/h2>/)[1];
 const member=db.prepare('SELECT id FROM bk_members WHERE family_id=?').get(fam);
 const pop=ck(await req('/login','',{mode:'population',head:refForTest(member.id),code})),p=await csrf('/population/dashboard',pop);
 const home=await req('/',pop);assert.equal(home.status,200);assert.equal(home.headers.get('set-cookie'),null);
 const ph=await home.text();assert.match(ph,/href="\/population\/dashboard"/);assert.match(ph,/href="\/population\/mes-informations"/);assert.match(ph,/href="\/population\/assistance"/);assert.match(ph,/href="\/histoire"/);assert.match(ph,/action="\/logout"/);assert.doesNotMatch(ph,/href="\/admin\/|action="\/login"/);assert.doesNotMatch(ph,/class="nav-public-link"/);const memberNav=ph.match(/<nav class="portal-nav" aria-label="Menu principal">([\s\S]*?)<\/nav>/)[1];assert.equal((memberNav.match(/<details class="portal-nav-group/g)||[]).length,3);for(const k of ['dashboard','profil','mes-informations','descendants','propositions','abonnement','cotisations','paiements','demandes','assistance','evenements','projets','courriers'])assert.ok(memberNav.includes('href="/population/'+k+'"'),k);assert.doesNotMatch(ph,/href="\/">Accueil</);
 assert.doesNotMatch(ph,/landing-institutional|connected-institutional|hero-chief-message|chef-bouakro-transparent|Mot du chef du village/);assert.match(ph,/connected-home-services/);
 assert.match(await (await req('/population/dashboard',pop)).text(),/href="\/"[^>]*>Accueil</);
 const privateCensus=await req('/recensement',pop);assert.equal(privateCensus.status,200);assert.match(await privateCensus.text(),/href="\/">Accueil</);
 assert.match(await (await req('/histoire',pop)).text(),/action="\/logout"/);
 assert.equal((await req('/',pop)).status,200);assert.equal((await req('/population/mes-informations',pop)).status,200);
 assert.notEqual((await req('/logout',pop)).status,303);
 assert.equal((await req('/population/dashboard',pop)).status,200);
 assert.equal((await req('/logout',pop,{csrf:p})).status,303);
 assert.equal((await req('/population/dashboard',pop)).status,401);
 assert.match(await (await req('/',pop)).text(),/action="\/login"/);
 assert.equal((await req('/admin/dashboard',admin)).status,200);
 assert.equal((await req('/logout',admin,{csrf:a})).status,303);
 assert.equal((await req('/admin/dashboard',admin)).status,401);
});

test('V1.4.2 : accueil épuré, dialogue de connexion, onglets et réouverture sur erreur',async()=>{
 db.exec('DELETE FROM bk_rate');
 const home=await req('/'),body=await home.text();assert.equal(home.status,200);
 assert.match(body,/<dialog id="login-dialog" class="login-dialog" aria-labelledby="login-title">/);
 assert.equal((body.match(/data-login-open/g)||[]).length,1);
 assert.match(body,/<div id="login-panel-admin" role="tabpanel" aria-labelledby="login-tab-admin" hidden>/);
 assert.match(body,/<div id="login-panel-population" role="tabpanel" aria-labelledby="login-tab-population">/);
 assert.ok(body.indexOf('</main>')<body.indexOf('<dialog'));
 assert.equal((body.match(/action="\/login"/g)||[]).length,2);
 const admin=await req('/?connexion=admin'),adminHTML=await admin.text();
 assert.match(adminHTML,/<dialog[^>]+open data-login-auto>/);
 assert.match(adminHTML,/<div id="login-panel-population"[^>]+hidden>/);
 assert.match(adminHTML,/<div id="login-panel-admin" role="tabpanel" aria-labelledby="login-tab-admin">/);
 const population=await req('/?connexion=population');assert.match(await population.text(),/<dialog[^>]+open data-login-auto>/);
 const intent=await req('/?retour=%2Fpopulation%2Fassistance');const markup=await intent.text();assert.match(markup,/<dialog[^>]+open data-login-auto>/);assert.equal((markup.match(/name="return_to" value="\/population\/assistance"/g)||[]).length,2);
 const bad=await req('/login','',{mode:'admin',email:env.ADMIN_EMAIL,password:'wrong-secret-V142'});assert.equal(bad.status,401);
 const error=await bad.text();assert.match(error,/<dialog[^>]+open data-login-auto>/);assert.match(error,/Identifiants incorrects/);assert.doesNotMatch(error,/wrong-secret-V142/);
 const wrong=await req('/login','',{mode:'population',head:'Inconnu',code:'wrong-code-V142',return_to:'/population/assistance'});assert.equal(wrong.status,401);const wrongHTML=await wrong.text();assert.match(wrongHTML,/<dialog[^>]+open data-login-auto>/);assert.match(wrongHTML,/name="return_to" value="\/population\/assistance"/);assert.doesNotMatch(wrongHTML,/wrong-code-V142/);
 const session=ck(await req('/login','',{mode:'admin',email:env.ADMIN_EMAIL,password:env.ADMIN_PASSWORD}));
 const connected=await req('/admin/dashboard',session);assert.equal(connected.status,200);assert.doesNotMatch(await connected.text(),/id="login-dialog"/);
});

test('V1.4.3 : mot du chef visible, publication administrative et texte sécurisé',async()=>{
 db.exec('DELETE FROM bk_rate');
 const first=await req('/');assert.equal(first.status,200);const initial=await first.text();
 assert.match(initial,/Mot du chef du village/);assert.doesNotMatch(initial,/Proposition de message, à valider par la chefferie/);assert.match(initial,/Chères filles, chers fils de Bouakro/);assert.match(initial,/chef-bouakro-transparent\.png/);
 assert.equal((await req('/admin/parametres/mot-chef')).status,401);
 const admin=ck(await req('/login','',{mode:'admin',email:env.ADMIN_EMAIL,password:env.ADMIN_PASSWORD})),a=await csrf('/admin/dashboard',admin);
 const panel=await req('/admin/parametres',admin);assert.match(await panel.text(),/href="\/admin\/parametres\/mot-chef"/);
 const editor=await req('/admin/parametres/mot-chef',admin);assert.equal(editor.status,200);assert.match(await editor.text(),/name="chief_message"/);
 assert.equal((await req('/admin/parametres/mot-chef',admin,{csrf:a,chief_message:'Non confirmé'})).status,400);
 assert.equal((await req('/admin/parametres/mot-chef',admin,{csrf:'bad',chief_message:'Non autorisé',confirmed:'1'})).status,403);
 const message='Bienvenue aux filles et fils de Bouakro.\n\nEnsemble, bâtissons notre avenir. <script>test</script>';
 assert.equal((await req('/admin/parametres/mot-chef',admin,{csrf:a,chief_message:message,confirmed:'1'})).status,303);
 const pub=await req('/');const markup=await pub.text();assert.match(markup,/Bienvenue aux filles et fils de Bouakro/);assert.match(markup,/&lt;script&gt;test&lt;\/script&gt;/);assert.doesNotMatch(markup,/<script>test<\/script>/);assert.doesNotMatch(markup,/Proposition de message, à valider/);
 const privateHome=await req('/admin/dashboard',admin);const privateMarkup=await privateHome.text();assert.doesNotMatch(privateMarkup,/Modifier le mot du chef|Bienvenue aux filles et fils de Bouakro|hero-chief-message|chef-bouakro-transparent/);assert.match(privateMarkup,/connected-home-services/);
 assert.equal(db.prepare("SELECT value FROM bk_settings WHERE key='bk:public:chief-message'").get().value,message);
});

test('V1.4.4 : bannière trois colonnes, logo, accès préservés et impressions',async()=>{
 db.exec('DELETE FROM bk_rate');
 const guest=await (await req('/')).text();
 assert.match(guest,/class="hero-content"/);assert.match(guest,/class="chief-portrait"/);assert.match(guest,/class="hero-chief-message"/);
 assert.doesNotMatch(guest,/hero-actions|village-highlights|Actualités et initiatives/);
 assert.match(guest,/class="nav-census" href="\/recensement"/);assert.match(guest,/data-login-open/);
 assert.match(guest,/href="https:\/\/wa.me\/2250777041790"/);
 assert.match(guest,/class="home-footer"/);assert.match(guest,/© BOUAKRO DIGITAL/);
 assert.match(guest,/class="print-letterhead"[^>]*><img[^>]+src="\/logo-bouakro.png"/);
 const admin=ck(await req('/login','',{mode:'admin',email:env.ADMIN_EMAIL,password:env.ADMIN_PASSWORD}));
 const report=await (await req('/admin/rapports',admin)).text();
 assert.match(report,/class="print-letterhead"[^>]*><img[^>]+src="\/logo-bouakro.png"/);
 const census=await (await req('/recensement')).text();assert.match(census,/class="print-letterhead"/);
 const rules=JSON.parse(fs.readFileSync(new URL('../public/_routes.json',import.meta.url),'utf8'));assert.ok(rules.exclude.includes('/logo-bouakro.png'));
 assert.ok(fs.statSync(new URL('../public/logo-bouakro.png',import.meta.url)).size>0);
});


test('V1.4.5 : accueil épuré et services des membres',async()=>{
 db.exec('DELETE FROM bk_rate');
 const guest=await (await req('/')).text();
 assert.doesNotMatch(guest,/BOUAKRO, une communauté unie|Le recensement est accessible sans compte|Proposition de message, à valider par la chefferie|hero-description|hero-access-note/);
 assert.match(guest,/Mot du chef du village/);
 assert.match(guest,/class="hero-content"/);assert.match(guest,/class="chief-portrait"/);assert.match(guest,/class="hero-chief-message"/);
 assert.ok(guest.indexOf('</main>')<guest.indexOf('<footer class="home-footer">'));
 const admin=ck(await req('/login','',{mode:'admin',email:env.ADMIN_EMAIL,password:env.ADMIN_PASSWORD}));
 const connected=await (await req('/admin/dashboard',admin)).text();
 assert.match(connected,/portal-service-grid/);assert.match(connected,/Bienvenue, Super Administrateur/);assert.doesNotMatch(connected,/hero-description|hero-access-note|chief-message-review/);
});

test('V1.4.6 : portrait transparent unique et colonnes non encadrées',async()=>{
 db.exec('DELETE FROM bk_rate');
 const markup=await (await req('/')).text();
 assert.match(markup,/<img src="\/chef-bouakro-transparent\.png"[^>]*alt="Portrait officiel/);
 assert.doesNotMatch(markup,/srcset="\/chef-tenue-traditionnelle\.jpg"/);
 const rules=JSON.parse(fs.readFileSync(new URL('../public/_routes.json',import.meta.url),'utf8'));
 assert.ok(rules.exclude.includes('/chef-bouakro-transparent.png'));
 const png=fs.readFileSync(new URL('../public/chef-bouakro-transparent.png',import.meta.url));
 assert.equal(png.subarray(1,4).toString(),'PNG');assert.equal(png[25],6);
 const css=fs.readFileSync(new URL('../public/style.css',import.meta.url),'utf8');
 assert.match(css,/V1.4.6[\s\S]*border:0;[\s\S]*background:transparent/);
});

test('V1.4.8 : maquette institutionnelle compacte, assets originaux et WhatsApp flottant',async()=>{
 const markup=await (await req('/')).text();
 assert.match(markup,/href="\/style\.css\?v=1\.4\.20"/);
 assert.match(markup,/<\/footer><a class="whatsapp-float no-print" href="https:\/\/wa\.me\/2250777041790"/);
 assert.equal((markup.match(/href="https:\/\/wa\.me\/2250777041790"/g)||[]).length,1);
 assert.match(markup,/src="\/logo-bouakro\.png"/);
 assert.match(markup,/src="\/chef-bouakro-transparent\.png"/);
 assert.match(markup,/class="nav-census" href="\/recensement"/);
 assert.match(markup,/data-login-open/);
 const css=fs.readFileSync(new URL('../public/style.css',import.meta.url),'utf8').split('/* V1.4.7')[1];
 assert.match(css,/radial-gradient\(/);
 assert.match(css,/\.landing-institutional \.hero::before/);
 assert.match(css,/grid-template-columns:minmax\(0,1\.01fr\) minmax\(0,\.94fr\) minmax\(0,1\.46fr\)/);
 assert.match(css,/@media\(max-width:620px\)/);
 assert.match(css,/\.home \.whatsapp-float \{position:fixed;right:18px;bottom:18px/);
 assert.match(css,/font-size:clamp\(25px,2\.4vw,38px\)/);
 assert.match(css,/font-size:clamp\(38px,4\.5vw,78px\)/);
});

test('V1.4.10 : histoire et nouvelles dans le menu public, double titre du chef',async()=>{
 db.exec('DELETE FROM bk_rate');
 const guest=await req('/');assert.equal(guest.status,200);
 const markup=await guest.text();
 const nav=markup.match(/<nav aria-label="Navigation publique">([\s\S]*?)<\/nav>/)[1];
 assert.match(nav,/<a class="nav-public-link" href="\/histoire">Histoire de Diabo<\/a>/);
 assert.match(nav,/<a class="nav-public-link" href="\/evenements">Nouvelles du village<\/a>/);
 assert.equal((markup.match(/class="nav-public-link"/g)||[]).length,2);
 const hero=markup.match(/<section class="hero"[\s\S]*?<\/main>/)[0];
 assert.doesNotMatch(hero,/public-home-shortcut|nav-public-link/);
 assert.match(hero,/<figcaption><strong>KOUAKOU AMANI DENIS<\/strong><span class="chief-land-title">Chef de terre de Diabo<\/span><span>Chef du village de Bouakro<\/span><\/figcaption>/);
 for(const path of ['/histoire','/evenements']){
   const response=await req(path);assert.equal(response.status,200);assert.equal(response.headers.get('location'),null);
 }
 const pub=db.prepare("INSERT INTO bk_records(module,title,description,public) VALUES('evenements','EVENEMENT PUBLIC V149','Annonce publique',1)").run().lastInsertRowid;
 const priv=db.prepare("INSERT INTO bk_records(module,title,description,public) VALUES('evenements','EVENEMENT PRIVE V149','Ne pas publier',0)").run().lastInsertRowid;
 try{
   const news=await (await req('/evenements')).text();assert.match(news,/EVENEMENT PUBLIC V149/);assert.doesNotMatch(news,/EVENEMENT PRIVE V149/);
 }finally{db.prepare('DELETE FROM bk_records WHERE id IN (?,?)').run(pub,priv)}
 const admin=ck(await req('/login','',{mode:'admin',email:env.ADMIN_EMAIL,password:env.ADMIN_PASSWORD}));
 assert.doesNotMatch(await (await req('/admin/dashboard',admin)).text(),/class="nav-public-link"/);
});

test('V1.4.11 : portrait réduit en fonction de la hauteur et trois colonnes sur ordinateur',()=>{
 const css=fs.readFileSync(new URL('../public/style.css',import.meta.url),'utf8').split('/* V1.4.11')[1].split('/* V1.4.12')[0];
 assert.match(css,/max-height:min\(42vh,420px\)/);
 assert.match(css,/min-width:960px\) and \(orientation:landscape\)/);
 assert.match(css,/calc\(100vh - 300px\)/);
 assert.match(css,/max-height:280px/);
 assert.doesNotMatch(css,/overflow(?:-y)?:\s*hidden/);
});

test('V1.4.15 : menu public masque aussi Accueil sur la page d’accueil',async()=>{
 const routes=['/','/histoire','/evenements','/recensement','/recensement/suivi','/recuperation-code'];
 const getNav=async(path,cookie='')=>{
  const response=await req(path,cookie);assert.equal(response.status,200);
  return (await response.text()).match(/<nav aria-label="Navigation publique">([\s\S]*?)<\/nav>/)[1];
 };
 for(const path of routes){
  const nav=await getNav(path);
  if(path==='/')assert.doesNotMatch(nav,/<a class="nav-home" href="\/">Accueil<\/a>/,path);
  else assert.match(nav,/<a class="nav-home" href="\/">Accueil<\/a>/,path);
  for(const href of ['/histoire','/evenements','/recensement']){
   const shown=nav.includes('href="'+href+'"');
   assert.equal(shown,path!==href,path+' -> '+href);
  }
 }
 const admin=ck(await req('/login','',{mode:'admin',email:env.ADMIN_EMAIL,password:env.ADMIN_PASSWORD}));
 const nav=await getNav('/histoire',admin);
 assert.doesNotMatch(nav,/href="\/histoire"/);
 assert.match(nav,/href="\/">Accueil/);
 assert.match(nav,/href="\/evenements"/);
});

test('V1.4.16 : navigation horizontale, tous les modules regroupés sans doublon',async()=>{
 db.exec('DELETE FROM bk_rate');
 const admin=ck(await req('/login','',{mode:'admin',email:env.ADMIN_EMAIL,password:env.ADMIN_PASSWORD}));
 const markup=await (await req('/admin/dashboard',admin)).text();
 assert.doesNotMatch(markup,/<aside>|data-menu/);
 assert.match(markup,/class="shell shell-horizontal"/);
 const nav=markup.match(/<nav class="portal-nav" aria-label="Menu principal">([\s\S]*?)<\/nav>/)[1];
 assert.equal((nav.match(/<details class="portal-nav-group/g)||[]).length,6);
 assert.doesNotMatch(nav,/<a class="portal-nav-home" href="\/">Accueil<\/a>/);
 assert.match(nav,/<a href="\/admin\/dashboard" class="active" aria-current="page">/);
 for(const k of ['dashboard','recensements','rectifications','population','familles','genealogie','vue-village','chefferie','quartiers','menages','foncier','infrastructures','economie','education','solidarite','associations','projets','evenements','histoire','faits','documents','courriers','demandes','tresorerie','cotisations','paiements','rapports','parametres','archives','audit']){
  assert.equal(nav.split('href="/admin/'+k+'"').length-1,1,k);
 }
 const home=await (await req('/admin/dashboard',admin)).text();assert.doesNotMatch(home,/class="portal-nav-home"/);
 const css=fs.readFileSync(new URL('../public/style.css',import.meta.url),'utf8').split('/* V1.4.16')[1];assert.match(css,/grid-template-columns:repeat\(auto-fit/);assert.doesNotMatch(css,/overflow-x:\s*(auto|scroll)/);
 const js=fs.readFileSync(new URL('../public/app.js',import.meta.url),'utf8');assert.match(js,/other\.open=false/);assert.match(js,/open\.querySelector\('summary'\)\?\.focus\(\)/);
});

test('V1.4.17 : logo, menu horizontal et déconnexion dans le même en-tête',async()=>{
 db.exec('DELETE FROM bk_rate');
 const admin=ck(await req('/login','',{mode:'admin',email:env.ADMIN_EMAIL,password:env.ADMIN_PASSWORD}));
 const markup=await (await req('/admin/dashboard',admin)).text();
 const header=markup.match(/<header class="top">([\s\S]*?)<\/header>/)[1];
 const brand=header.indexOf('class="brand"'),nav=header.indexOf('class="portal-nav"'),account=header.indexOf('action="/logout"');
 assert.ok(brand>=0&&nav>brand&&account>nav);
 assert.equal((header.match(/<details class="portal-nav-group/g)||[]).length,6);
 assert.doesNotMatch(markup.slice(markup.indexOf('</header>')),/<nav class="portal-nav"/);
 const css=fs.readFileSync(new URL('../public/style.css',import.meta.url),'utf8').split('/* V1.4.17')[1];
 assert.match(css,/grid-template-areas:"brand navigation account"/);
 assert.match(css,/grid-auto-flow:column/);
 assert.match(css,/border-radius:14px/);
});

test('V1.4.18 : couleurs, hauteur et arrondis communs aux boutons du menu',()=>{
 const css=fs.readFileSync(new URL('../public/style.css',import.meta.url),'utf8').split('/* V1.4.18')[1];
 assert.match(css,/--portal-button-bg:#194d3a/);
 assert.match(css,/--portal-menu-radius:14px/);
 assert.match(css,/--portal-menu-height:44px/);
 assert.match(css,/\.portal-nav-home,[\s\S]*?\.portal-nav-group>summary,[\s\S]*?\.portal-account button\s*\{[\s\S]*?border-radius:var\(--portal-menu-radius\)/);
 assert.match(css,/\.portal-nav-group\.has-current>summary,[\s\S]*?border-color:var\(--portal-menu-gold\)/);
});

test('V1.4.20 : toutes les connexions du Super Administrateur aboutissent au tableau de bord unifié',async()=>{
 db.exec('DELETE FROM bk_rate');
 for(const remember of ['0','1']){
  const login=await req('/login','',{mode:'admin',email:env.ADMIN_EMAIL,password:env.ADMIN_PASSWORD,remember,return_to:'/population/assistance'});
  assert.equal(login.status,303);assert.equal(login.headers.get('location'),'/admin/dashboard');
  const admin=ck(login),root=await req('/',admin);assert.equal(root.status,303);assert.equal(root.headers.get('location'),'/admin/dashboard');
  const page=await req('/admin/dashboard',admin);assert.equal(page.status,200);const markup=await page.text();
  assert.match(markup,/<h1>Bienvenue, Super Administrateur<\/h1>/);
  const services=markup.match(/<section class="connected-home-services admin-dashboard-services"[\s\S]*?<\/section>/)[0];
  assert.equal((services.match(/class="service-card portal-service-card"/g)||[]).length,7);
  const labels=['Services et informations du village','Cotisations encaissées','Abonnements encaissés','Objectifs de collecte restant à atteindre','Profession (recensés validés)','Niveau d’études (recensés validés)','Accès rapides','Autres indicateurs administratifs'];
  let last=-1;for(const label of labels){const pos=markup.indexOf(label);assert.ok(pos>last,label);last=pos;}
  assert.match(markup,/class="admin-power-button" aria-label="Se déconnecter"/);
  assert.doesNotMatch(markup,/hero-chief-message|chef-bouakro-transparent|Mon tableau de bord/);
  assert.match(markup,/<details class="card admin-dashboard-more">/);
  if(process.env.BK_DASHBOARD_PREVIEW) fs.writeFileSync(process.env.BK_DASHBOARD_PREVIEW,markup);
  const token=(markup.match(/name="csrf" value="([^"]+)"/)||[])[1];assert.ok(token);
  assert.equal((await req('/logout',admin,{csrf:token})).status,303);
  assert.equal((await req('/admin/dashboard',admin)).status,401);
 }
});
