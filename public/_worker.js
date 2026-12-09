const modules={
 chefferie:['Chefferie','Fonction, mandat ou décision'], quartiers:['Quartiers','Quartier ou habitation'], menages:['Ménages','Ménage'], foncier:['Foncier et patrimoine','Parcelle ou dossier'], infrastructures:['Infrastructures','Équipement ou entretien'], economie:['Économie','Activité ou entreprise'], education:['Éducation et emploi','Formation ou emploi'], solidarite:['Solidarité','Action sociale'], associations:['Associations','Organisation'], projets:['Projets de développement','Projet'], evenements:['Événements','Cérémonie ou réunion'], histoire:['Histoire et traditions','Archive historique'], faits:['Faits individuels','Fait marquant'], documents:['Documents et archives','Dossier administratif'], courriers:['Courriers et communiqués','Courrier'], demandes:['Demandes administratives','Demande'], tresorerie:['Trésorerie','Recette ou dépense']
};
const publicMods=['histoire','evenements','projets','courriers'];
const WAVE='https://pay.wave.com/m/M_ci_Enx-2JNAklk-/c/ci/?amount=';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cash=v=>Number(v||0).toLocaleString('fr-FR')+' F CFA';
const ref=id=>'BK-M-'+String(id).padStart(6,'0');
const random=()=>Array.from(crypto.getRandomValues(new Uint8Array(24)),v=>v.toString(16).padStart(2,'0')).join('');
const enc=new TextEncoder();
async function digest(s){return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(s))),v=>v.toString(16).padStart(2,'0')).join('')}
async function hmac(s,key){const k=await crypto.subtle.importKey('raw',enc.encode(key),{name:'HMAC',hash:'SHA-256'},false,['sign']);return Array.from(new Uint8Array(await crypto.subtle.sign('HMAC',k,enc.encode(s))),v=>v.toString(16).padStart(2,'0')).join('')}
const norm=v=>String(v||'').normalize('NFKD').replace(/\p{Diacritic}/gu,'').trim().replace(/\s+/g,' ').toLowerCase();
function equal(a,b){if(a.length!==b.length)return false;let d=0;for(let i=0;i<a.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return d===0}
const headers={'content-type':'text/html; charset=utf-8','cache-control':'no-store, private','x-content-type-options':'nosniff','x-frame-options':'DENY','referrer-policy':'no-referrer','content-security-policy':"default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; frame-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'; object-src 'none'","permissions-policy":"camera=(), microphone=(), geolocation=()"};
const html=(body,status=200,extra={})=>new Response(body,{status,headers:{...headers,...extra}});
const go=(path,extra={})=>new Response(null,{status:303,headers:{...headers,location:path,...extra}});
const page=(title,body,role='')=>'<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>'+esc(title)+' · BOUAKRO DIGITAL</title><link rel="stylesheet" href="/style.css"><script src="/app.js" defer></script></head><body class="'+esc(role)+'">'+body+'</body></html>';
const brand='<div class="brand"><span class="mark">B</span><div>BOUAKRO DIGITAL<small>Notre village, notre avenir</small></div></div>';
const link=(url,label,cls='')=>'<a class="'+cls+'" href="'+esc(url)+'">'+esc(label)+'</a>';
const btn=(url,label)=>link(url,label,'btn');
const card=(body)=>'<section class="card">'+body+'</section>';
const head=(title,action='')=>'<div class="pagehead"><div><p class="eyebrow">Registre villageois</p><h1>'+esc(title)+'</h1></div><div class="actions">'+action+'</div></div>';
const print='<button type="button" class="secondary" data-print>Imprimer / PDF</button>';
const field=(label,name,val='',type='text',required=false)=>'<label>'+esc(label)+(type==='textarea'?'<textarea name="'+name+'" '+(required?'required':'')+'>'+esc(val)+'</textarea>':'<input name="'+name+'" type="'+type+'" value="'+esc(val)+'" '+(required?'required':'')+'>')+'</label>';
const select=(label,name,opts,val)=>'<label>'+esc(label)+'<select name="'+name+'">'+opts.map(([v,l])=>'<option value="'+esc(v)+'" '+(String(v)===String(val)?'selected':'')+'>'+esc(l)+'</option>').join('')+'</select></label>';
const table=(heads,rows)=>'<div class="tablewrap"><table><thead><tr>'+heads.map(h=>'<th>'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+(rows.length?rows.map(r=>'<tr>'+r.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join(''):'<tr><td colspan="'+heads.length+'" class="muted">Aucun enregistrement.</td></tr>')+'</tbody></table></div>';
const detail=entries=>'<dl>'+entries.map(([k,v])=>'<div><dt>'+esc(k)+'</dt><dd>'+esc(v||'—')+'</dd></div>').join('')+'</dl>';
const form=(s,action,body,label='Enregistrer',extra='')=>'<form method="post" action="'+esc(action)+'" '+extra+'><input type="hidden" name="csrf" value="'+esc(s?.csrf||'')+'">'+body+'<button>'+esc(label)+'</button></form>';
const search=q=>'<form class="search" method="get"><input name="q" placeholder="Rechercher…" value="'+esc(q)+'"><button>Rechercher</button></form>';
const pick=(f,k,max=5000)=>String(f.get(k)||'').trim().slice(0,max);
const chk=(f,k)=>f.get(k)==='1'?1:0;
const num=(f,k)=>{const n=Number(f.get(k)||0);if(!Number.isSafeInteger(n)||n<0||n>1000000000)throw new Err('Montant invalide',400);return n};
const checked=(label,name,value)=>'<label><input type="checkbox" class="check" name="'+name+'" value="1" '+(value?'checked':'')+'> '+esc(label)+'</label>';
class Err extends Error{constructor(m,status=400){super(m);this.status=status}}
const assert=(condition,msg,status=400)=>{if(!condition)throw new Err(msg,status)};
const active=s=>s?.role==='admin'||!!(s?.expiry&&s.expiry>new Date().toISOString().slice(0,19).replace('T',' '));
function shell(s,title,body,path){
 const admin=s.role==='admin', base=admin?'/admin':'/population';
 const nav=admin?{ 'Pilotage':[['dashboard','Tableau de bord'],['population','Population'],['familles','Familles'],['genealogie','Généalogie']], 'Administration':Object.entries(modules).map(([k,v])=>[k,v[0]]), 'Finances et archives':[['cotisations','Cotisations Wave'],['paiements','Paiements'],['rapports','Rapports'],['parametres','Paramètres'],['archives','Corbeille'],['audit','Journal des opérations']]}:{'Mon espace':[['dashboard','Tableau de bord'],['profil','Mon profil'],['descendants','Mes descendants et conjoints'],['abonnement','Mon abonnement'],['cotisations','Cotisations Wave'],['paiements','Mes paiements'],['demandes','Mes demandes'],['evenements','Événements'],['projets','Projets'],['courriers','Communiqués']]};
 const menu=Object.entries(nav).map(([g,items])=>'<h4>'+esc(g)+'</h4>'+items.map(([k,v])=>link(base+'/'+k,v,path.startsWith(base+'/'+k)?'active':'')).join('')).join('');
 return page(title,'<div class="shell"><aside>'+brand+menu+'</aside><div><header class="top"><button class="menu-toggle secondary" data-menu aria-label="Menu">☰</button>'+brand+'<div class="actions"><span class="muted">'+(admin?'Super Administrateur':esc(s.name))+'</span>'+form(s,'/logout','','Déconnexion')+'</div></header><main class="main">'+body+'</main><footer class="foot">BOUAKRO DIGITAL · Commune de Diabo · Espace '+(admin?'administratif':'privé')+'</footer></div></div>'+(!admin?'<div class="watermark" aria-hidden="true">'+esc(ref(s.member_id)+' • '+new Date().toISOString().slice(0,16))+'</div>':''),admin?'admin':'population');
}
function publicHeader(){return '<header class="public-head">'+link('/','BOUAKRO DIGITAL','brand')+'<nav>'+publicMods.map(k=>link('/'+k,modules[k][0])).join('')+link('/','Connexion')+'</nav></header>'}
function age(b,d){const start=new Date(b),end=d?new Date(d):new Date();if(isNaN(start)||isNaN(end)||end<start)return 'Non renseigné';let a=end.getUTCFullYear()-start.getUTCFullYear();if(end.toISOString().slice(5,10)<start.toISOString().slice(5,10))a--;return a+' ans'}
const memberFields=[['Nom et prénoms','name'],['Sexe','sex'],['Date de naissance','birth','date'],['Lieu de naissance','birthplace'],['Résidence actuelle','residence'],['Téléphone','phone'],['Email','email','email'],['Profession','profession'],['Niveau d’études','education'],['Situation matrimoniale','marital'],['Nationalité','nationality'],['Ménage','household'],['Date de décès','death','date'],['Lieu d’inhumation','burial'],['Biographie / description','biography','textarea']];
export default {async fetch(req,env){
 const u=new URL(req.url), path=u.pathname.replace(/\/$/,'')||'/', parts=path.split('/').filter(Boolean);
 if(['/style.css','/app.js','/village.svg'].includes(path))return env.ASSETS.fetch(req);
 const db=env.city_d1;
 const sql=(q,...args)=>db.prepare(q).bind(...args), all=async(q,...args)=>(await sql(q,...args).all()).results, one=(q,...args)=>sql(q,...args).first(), run=(q,...args)=>sql(q,...args).run();
 const audit=(s,action,d)=>run('INSERT INTO bk_audit(actor,action,detail) VALUES(?,?,?)',s.role==='admin'?'admin':ref(s.member_id),action,String(d));
 let s=null;
 try{
 assert(db,'D1 non configurée. Appliquez le schéma SQL.',503);
 const token=req.headers.get('cookie')?.match(/(?:^|;\s*)bk_session=([a-f0-9]{48})(?:;|$)/)?.[1];
 if(token)s=await one('SELECT s.*,m.name,m.expiry FROM bk_sessions s LEFT JOIN bk_members m ON m.id=s.member_id WHERE token=? AND expires>? AND (s.role=\'admin\' OR m.archived=0)',await digest(token),Date.now());
 let f=null;
 if(req.method==='POST'){
  assert(req.headers.get('origin')===u.origin,'Origine non autorisée',403);
  const size=Number(req.headers.get('content-length')||0);assert(size<=12582912,'Fichier trop volumineux',413);
  f=await req.formData();
  if(path!=='/login'){assert(s,'Connectez-vous',401);assert(equal(pick(f,'csrf'),s.csrf),'Session invalide',403)}
 }else assert(req.method==='GET','Méthode non autorisée',405);
 if(path==='/login'&&f){
  assert(env.ADMIN_EMAIL&&env.ADMIN_PASSWORD&&env.CODE_PEPPER&&env.ADMIN_PASSWORD.length>=16&&env.CODE_PEPPER.length>=32,'Configuration de sécurité incomplète.',503);
  const key='login:'+await digest(req.headers.get('CF-Connecting-IP')||'local'), t=Math.floor(Date.now()/900000);
  await run('INSERT INTO bk_rate VALUES(?,?,1) ON CONFLICT(key) DO UPDATE SET attempts=CASE WHEN window=excluded.window THEN attempts+1 ELSE 1 END,window=excluded.window',key,t);
  const rate=await one('SELECT attempts FROM bk_rate WHERE key=?',key);assert(rate.attempts<=10,'Trop de tentatives. Réessayez dans 15 minutes.',429);
  let role='population',mid=null;
  if(f.get('mode')==='admin'){
   assert(norm(f.get('email'))===norm(env.ADMIN_EMAIL)&&equal(await digest(pick(f,'password')),await digest(env.ADMIN_PASSWORD)),'Identifiants incorrects',401);role='admin';
  }else{
   const code=pick(f,'code').toLowerCase(),m=await one('SELECT m.id,f.head FROM bk_members m JOIN bk_families f ON f.id=m.family_id WHERE m.code_hash=? AND m.archived=0 AND f.archived=0',await hmac(code,env.CODE_PEPPER));
   assert(m&&norm(m.head)===norm(f.get('head')),'Identifiants incorrects',401);mid=m.id;
  }
  const tok=random();await run('INSERT INTO bk_sessions VALUES(?,?,?,?,?)',await digest(tok),role,mid,random(),Date.now()+8*3600000);
  await audit({role,member_id:mid},'Connexion','Session ouverte');
  return go('/'+role+'/dashboard',{'set-cookie':'bk_session='+tok+'; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=28800'});
 }
 if(path==='/logout'&&f){await run('DELETE FROM bk_sessions WHERE token=?',s.token);return go('/',{'set-cookie':'bk_session=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0'})}
 if(path==='/'){
  if(s)return go('/'+s.role+'/dashboard');
  const admin=u.searchParams.get('connexion')==='admin';
  let description='BOUAKRO, une communauté unie autour de sa mémoire, de ses traditions et de son développement.';
  try{description=await env.city_kv?.get('bk:public:description')||description}catch{}
  return html(page('Accueil',publicHeader()+'<div class="landing"><section class="hero"><img src="/village.svg" alt="Illustration d’un village ivoirien"><div class="hero-content"><p class="eyebrow">Commune de Diabo · Côte d’Ivoire</p><h1>Notre village, notre histoire, notre avenir.</h1><p>'+esc(description)+'</p><div class="actions">'+link('/histoire','Notre histoire','btn secondary')+link('/projets','Nos projets','btn secondary')+'</div></div></section><section class="login"><p class="eyebrow">Portail sécurisé</p><h2>Bienvenue à Bouakro</h2><p class="muted">Sélectionnez votre espace de connexion.</p><div class="tabs">'+link('/','Population',admin?'':'active')+link('/?connexion=admin','Super Administrateur',admin?'active':'')+'</div><form method="post" action="/login"><input type="hidden" name="mode" value="'+(admin?'admin':'population')+'">'+(admin?field('Adresse électronique','email','','email',true)+field('Mot de passe','password','','password',true):field('Nom du chef de famille','head','','text',true)+field('Code d’identification confidentiel','code','','password',true))+'<button>Se connecter</button></form><div class="alert">Code ou mot de passe oublié ? Contactez la chefferie ou le responsable de la plateforme.</div><small>Les données privées sont protégées et accessibles uniquement aux personnes autorisées.</small></section></div><footer class="foot">BOUAKRO DIGITAL · Tous droits réservés</footer>'));
 }
 if(publicMods.includes(parts[0])&&parts.length<=2&&!f){
  const rows=parts[1]?await all('SELECT * FROM bk_records WHERE module=? AND id=? AND public=1 AND member_id IS NULL AND archived=0',parts[0],parts[1]):await all('SELECT * FROM bk_records WHERE module=? AND public=1 AND member_id IS NULL AND archived=0 ORDER BY id DESC LIMIT 100',parts[0]);
  return html(page(modules[parts[0]][0],publicHeader()+'<main class="public-content">'+head(modules[parts[0]][0])+ (rows.length?rows.map(r=>card('<h2>'+link('/'+r.module+'/'+r.id,r.title)+'</h2><p class="muted">'+esc(r.date+' '+r.location)+'</p><p class="pre">'+esc(r.description)+'</p>')).join(''):card('Aucune publication disponible.'))+'</main>'));
 }
 assert(s,'Connectez-vous pour accéder à cet espace.',401);
 const admin=s.role==='admin', base='/'+s.role, mod=parts[1], id=parts[2], sub=parts[3], q=(u.searchParams.get('q')||'').slice(0,150);
 const render=(title,body)=>html(shell(s,title,body,path));
 const getMember=async i=>{const m=await one('SELECT m.*,f.name family,f.head FROM bk_members m JOIN bk_families f ON f.id=m.family_id WHERE m.id=? AND m.archived=0',i);assert(m,'Membre introuvable',404);return m};
 const allowed=async i=>{
  if(admin)return true;
  if(!active(s))return false;
  if(Number(i)===s.member_id)return true;
  const r=await one("WITH RECURSIVE d(id) AS (SELECT ? UNION SELECT r.child FROM bk_relations r JOIN d ON r.parent=d.id WHERE r.kind='parent') SELECT m.id FROM bk_members m WHERE m.id=? AND m.archived=0 AND m.consent=1 AND (m.id IN (SELECT id FROM d) OR EXISTS(SELECT 1 FROM bk_relations WHERE kind='conjoint' AND ((parent=? AND child=m.id) OR (child=? AND parent=m.id))))",s.member_id,i,s.member_id,s.member_id);
  return !!r;
 };
 if(parts[0]==='media'){
  const m=await one('SELECT * FROM bk_media WHERE id=?',parts[1]);assert(m,'Fichier introuvable',404);
  assert(admin||(m.member_id&&m.shared&&await allowed(m.member_id)&&m.mime.startsWith('image/')),'Accès non autorisé',403);
  assert(env.city_r2,'R2 non configuré',503);const obj=await env.city_r2.get(m.id);assert(obj,'Fichier manquant',404);
  return new Response(obj.body,{headers:{...headers,'content-type':m.mime,'content-disposition':(m.mime.startsWith('image/')?'inline':'attachment')+'; filename="document-'+m.id+'"'}});
 }
 assert(parts[0]===s.role,'Accès interdit',403);
 if(mod==='dashboard'){
  if(admin){
   const counts=await all("SELECT 'Population' title,count(*) n,'population' route FROM bk_members WHERE archived=0 UNION ALL SELECT 'Familles',count(*),'familles' FROM bk_families WHERE archived=0 UNION ALL SELECT 'Abonnements actifs',count(*),'population' FROM bk_members WHERE expiry>datetime('now') AND archived=0 UNION ALL SELECT 'Paiements à vérifier',count(*),'paiements' FROM bk_payments WHERE status='pending' UNION ALL SELECT 'Activités de cotisation',count(*),'cotisations' FROM bk_campaigns WHERE open=1 UNION ALL SELECT 'Projets',count(*),'projets' FROM bk_records WHERE module='projets' AND archived=0");
   const sums=await one("SELECT coalesce(sum(CASE WHEN kind='contribution' THEN amount ELSE 0 END),0) contributions,coalesce(sum(CASE WHEN kind!='contribution' THEN amount ELSE 0 END),0) abonnements FROM bk_payments WHERE status='confirmed'");
   return render('Tableau de bord',head('Tableau de bord',btn('/admin/population/nouveau','+ Ajouter un membre'))+'<div class="cards">'+counts.map(r=>'<a class="card" href="/admin/'+r.route+'"><div class="muted">'+esc(r.title)+'</div><div class="stat">'+r.n+'</div><small>Voir le registre →</small></a>').join('')+'</div><div class="grid">'+card('<h3>Cotisations encaissées</h3><div class="price">'+cash(sums.contributions)+'</div>')+card('<h3>Abonnements encaissés</h3><div class="price">'+cash(sums.abonnements)+'</div>')+'</div>');
  }
  return render('Mon espace',head('Bienvenue, '+s.name)+card('<h2>Votre abonnement</h2><p>'+ (active(s)?'Actif jusqu’au '+esc(s.expiry):'Aucun abonnement actif')+'</p>'+btn('/population/abonnement','Gérer mon abonnement'))+'<div class="grid">'+[['profil','Ma fiche'],['descendants','Ma famille'],['cotisations','Participer aux activités'],['demandes','Mes demandes']].map(([k,v])=>card('<h3>'+esc(v)+'</h3>'+btn(base+'/'+k,'Consulter'))).join('')+'</div>');
 }
 if(mod==='familles'&&admin){
  if(f){
   const n=pick(f,'name'),h=pick(f,'head');assert(n&&h,'Nom et chef obligatoires');
   const vals=[n,h,pick(f,'neighborhood'),pick(f,'history'),pick(f,'contact')];
   if(id)await run('UPDATE bk_families SET name=?,head=?,neighborhood=?,history=?,contact=? WHERE id=?',...vals,id);
   else await run('INSERT INTO bk_families(name,head,neighborhood,history,contact) VALUES(?,?,?,?,?)',...vals);
   await audit(s,'Famille enregistrée',n);return go(base+'/familles');
  }
  if(id){const r=id==='nouveau'?{}:await one('SELECT * FROM bk_families WHERE id=?',id);assert(r,'Famille introuvable',404);const members=id==='nouveau'?[]:await all('SELECT id,name FROM bk_members WHERE family_id=? AND archived=0',id);return render('Famille',head('Fiche famille',print)+card(form(s,base+'/familles'+(id==='nouveau'?'':'/'+id),'<div class="formgrid">'+field('Nom de famille','name',r.name,'text',true)+field('Chef de famille','head',r.head,'text',true)+field('Quartier','neighborhood',r.neighborhood)+field('Contact','contact',r.contact)+field('Histoire','history',r.history,'textarea')+'</div>'))+card('<h2>Membres rattachés</h2>'+table(['Matricule','Nom'],members.map(m=>[ref(m.id),link(base+'/population/'+m.id,m.name)]))));}
  const rows=await all('SELECT f.*, (SELECT count(*) FROM bk_members WHERE family_id=f.id AND archived=0) n FROM bk_families f WHERE archived=0 AND (name LIKE ? OR head LIKE ?) ORDER BY name','%'+q+'%','%'+q+'%');
  return render('Familles',head('Familles',btn(base+'/familles/nouveau','+ Nouvelle famille')+print)+card(search(q)+table(['Famille','Chef','Quartier','Membres'],rows.map(r=>[link(base+'/familles/'+r.id,r.name),esc(r.head),esc(r.neighborhood),r.n]))));
 }
 if(admin&&mod==='archives'){
  if(f){assert(id&&['membre','dossier'].includes(pick(f,'type')),'Type invalide');const t=pick(f,'type')==='membre'?'bk_members':'bk_records';await run('UPDATE '+t+' SET archived=0 WHERE id=?',id);await audit(s,'Restauration',t+':'+id);return go(base+'/archives')}
  const members=await all('SELECT id,name FROM bk_members WHERE archived=1'),records=await all('SELECT id,title,module FROM bk_records WHERE archived=1');
  return render('Corbeille',head('Corbeille et restauration')+card('<h2>Membres archivés</h2>'+table(['Membre','Action'],members.map(m=>[esc(m.name),form(s,path+'/'+m.id,'<input type="hidden" name="type" value="membre">','Restaurer')]))+'<h2>Dossiers archivés</h2>'+table(['Dossier','Module','Action'],records.map(r=>[esc(r.title),esc(modules[r.module]?.[0]),form(s,path+'/'+r.id,'<input type="hidden" name="type" value="dossier">','Restaurer')]))));
 }
 if(admin&&mod==='genealogie'&&id){
  const root=await getMember(id);
  const members=await all('SELECT id,name FROM bk_members WHERE archived=0'),relations=await all("SELECT * FROM bk_relations WHERE kind='parent'");
  const names=new Map(members.map(m=>[m.id,m.name]));
  function branch(mid,depth,seen){if(depth>12||seen.has(mid)||!names.has(mid))return '';const next=new Set(seen).add(mid);const children=relations.filter(r=>r.parent===mid&&names.has(r.child));return '<li><a class="tree-node" href="/admin/population/'+mid+'">'+esc(names.get(mid))+'</a>'+(children.length?'<ul>'+children.map(r=>branch(r.child,depth+1,next)).join('')+'</ul>':'')+'</li>'}
  return render('Arbre généalogique',head('Descendance de '+root.name,print)+card('<div class="tree"><ul>'+branch(root.id,0,new Set())+'</ul></div><p class="muted">Douze générations maximum par vue. Cliquez sur un nom pour consulter sa fiche.</p>'));
 }
 if((mod==='population'&&admin)||(!admin&&['profil','membres','descendants'].includes(mod))||(admin&&mod==='genealogie')){
  if(mod==='profil')return go(base+'/membres/'+s.member_id);
  const list=!id||mod==='descendants'||mod==='genealogie';
  if(list){
   assert(admin||active(s),'Abonnement requis. Rendez-vous dans Mon abonnement.',403);
   let rows=await all('SELECT m.id,m.name,m.sex,m.status,m.birth,f.name family FROM bk_members m JOIN bk_families f ON f.id=m.family_id WHERE m.archived=0 AND (m.name LIKE ? OR f.name LIKE ?) ORDER BY m.name','%'+q+'%','%'+q+'%');
   if(!admin){const selected=[];for(const r of rows){if(await allowed(r.id))selected.push(r)}rows=selected}
   return render('Membres',head(mod==='genealogie'?'Répertoire généalogique':admin?'Population':'Famille autorisée',admin?btn(base+'/population/nouveau','+ Nouveau membre')+print:'')+card(search(q)+table(['Matricule','Nom','Famille','Sexe','Statut'],rows.map(r=>[ref(r.id),link(base+(mod==='genealogie'?'/genealogie/':admin?'/population/':'/membres/')+r.id,r.name),esc(r.family),esc(r.sex),esc(r.status)]))));
  }
  if(id==='nouveau'||sub==='modifier'){
   assert(admin,'Accès interdit',403);
   const m=id==='nouveau'?{}:await getMember(id);
   const families=await all('SELECT id,name,head FROM bk_families WHERE archived=0 ORDER BY name');
   assert(families.length,'Créez d’abord une famille.');
   if(f){
    assert(pick(f,'name')&&families.some(r=>String(r.id)===pick(f,'family_id')),'Nom ou famille invalide');
    const keys=memberFields.map(x=>x[1]).concat(['status']);
    const values=keys.map(k=>pick(f,k));
    const cols=['family_id',...keys,'consent'],vals=[Number(f.get('family_id')),...values,chk(f,'consent')];
    if(id==='nouveau'){
     assert(env.CODE_PEPPER?.length>=32,'Configurez CODE_PEPPER',503);
     const code=random().slice(0,32);
     const r=await run('INSERT INTO bk_members('+cols.join(',')+',code_hash) VALUES('+cols.concat('code_hash').map(()=>'?').join(',')+')',...vals,await hmac(code,env.CODE_PEPPER));
     await audit(s,'Création membre',r.meta.last_row_id);
     return render('Code confidentiel',head('Membre créé')+card('<div class="alert">Remettez ce code uniquement au membre. Il ne sera plus affiché.</div><h2>'+esc(code)+'</h2>'+btn(base+'/population/'+r.meta.last_row_id,'Ouvrir la fiche')));
    }
    await run('UPDATE bk_members SET '+cols.map(k=>k+'=?').join(',')+' WHERE id=?',...vals,id);await audit(s,'Modification membre',id);return go(base+'/population/'+id);
   }
   return render('Enregistrement',head(id==='nouveau'?'Nouveau membre':'Modifier '+m.name)+card(form(s,path,'<div class="formgrid">'+select('Famille','family_id',families.map(r=>[r.id,r.name+' — '+r.head]),m.family_id)+memberFields.map(([l,k,t])=>field(l,k,m[k],t||'text',k==='name')).join('')+select('Statut','status',[['Vivant','Vivant'],['Décédé','Décédé'],['Inconnu','Inconnu']],m.status||'Vivant')+checked('Autoriser la consultation familiale (consentement vérifié / représentant autorisé)','consent',m.consent)+'</div>')));
  }
  assert(await allowed(id),'Fiche non autorisée ou abonnement expiré',403);
  const m=await getMember(id);
  const memberPath=base+(admin?'/population/':'/membres/')+id;
  if(f){
   assert(admin,'Lecture seule',403);
   if(sub==='code'){
    const code=random().slice(0,32);await db.batch([sql('UPDATE bk_members SET code_hash=? WHERE id=?',await hmac(code,env.CODE_PEPPER),id),sql('DELETE FROM bk_sessions WHERE member_id=?',id)]);
    await audit(s,'Renouvellement code',id);return render('Code confidentiel',head('Nouveau code')+card('<h2>'+esc(code)+'</h2><p>À remettre au membre uniquement.</p>'+btn(memberPath,'Retour')));
   }
   if(sub==='relation'){
    const other=Number(f.get('other')),kind=pick(f,'kind');await getMember(other);assert(other!==m.id&&['parent','enfant','conjoint'].includes(kind),'Relation invalide');
    let a=kind==='enfant'?m.id:other,b=kind==='enfant'?other:m.id;if(kind==='conjoint'){a=Math.min(m.id,other);b=Math.max(m.id,other)}
    await run('INSERT INTO bk_relations(parent,child,kind) VALUES(?,?,?)',a,b,kind==='conjoint'?'conjoint':'parent');await audit(s,'Relation ajoutée',id);return go(memberPath);
   }
   if(sub==='upload'){
    assert(env.city_r2,'Configurez le bucket R2',503);const file=f.get('file');assert(file&&file.size>0&&file.size<=10*1024*1024,'Fichier limité à 10 Mo');
    const allowedTypes=['image/jpeg','image/png','image/webp','application/pdf'];assert(allowedTypes.includes(file.type),'Format autorisé : JPEG, PNG, WebP, PDF');
    const bytes=new Uint8Array(await file.arrayBuffer());const valid=file.type==='image/jpeg'?bytes[0]===255&&bytes[1]===216:file.type==='image/png'?bytes.slice(0,4).join(',')==='137,80,78,71':file.type==='image/webp'?new TextDecoder().decode(bytes.slice(0,4))==='RIFF'&&new TextDecoder().decode(bytes.slice(8,12))==='WEBP':new TextDecoder().decode(bytes.slice(0,5))==='%PDF-';assert(valid,'Type de fichier non valide');
    const key=random();await env.city_r2.put(key,bytes,{httpMetadata:{contentType:file.type}});try{await run('INSERT INTO bk_media(id,member_id,title,filename,mime,bytes,shared) VALUES(?,?,?,?,?,?,?)',key,id,pick(f,'title')||file.name,file.name,file.type,file.size,chk(f,'shared'))}catch(e){await env.city_r2.delete(key);throw e}
    await audit(s,'Import média',key);return go(memberPath);
   }
   if(sub==='relation-supprimer'){await run('DELETE FROM bk_relations WHERE parent=? AND child=? AND kind=? AND (parent=? OR child=?)',Number(f.get('parent')),Number(f.get('child')),pick(f,'kind'),id,id);return go(memberPath)}
   if(sub==='archive'){await db.batch([sql('UPDATE bk_members SET archived=1 WHERE id=?',id),sql('DELETE FROM bk_sessions WHERE member_id=?',id)]);await audit(s,'Archivage membre',id);return go(base+'/population')}
   throw new Err('Action inconnue',404);
  }
  const relations=await all("SELECT r.*,m.id other,m.name FROM bk_relations r JOIN bk_members m ON m.id=CASE WHEN r.parent=? THEN r.child ELSE r.parent END WHERE (r.parent=? OR r.child=?) AND m.archived=0",id,id,id);
  const rel=[];for(const r of relations)if(await allowed(r.other))rel.push(r);
  const facts=await all("SELECT * FROM bk_records WHERE member_id=? AND archived=0 AND (module='faits' OR module='evenements') ORDER BY date",id);
  const media=await all('SELECT * FROM bk_media WHERE member_id=? ORDER BY created DESC',id);
  const visible=admin?media:media.filter(x=>x.shared&&x.mime.startsWith('image/'));
  await audit(s,'Consultation fiche',id);
  const photo=visible.find(x=>x.mime.startsWith('image/'));
  const personFields=admin||m.id===s.member_id?memberFields:memberFields.filter(x=>!['phone','email','residence','household','death','burial'].includes(x[1]));
  let body=head('Fiche individuelle',admin?btn(memberPath+'/modifier','Modifier')+btn('/admin/genealogie/'+id,'Arbre des descendants')+print:'')+card('<div class="profile">'+(photo?'<img class="avatar" src="/media/'+photo.id+'" alt="Portrait">':'<div class="avatar">'+esc(m.name[0])+'</div>')+'<div><h2>'+esc(m.name)+'</h2><p class="muted">'+ref(m.id)+' · '+esc(m.family)+'</p><span class="tag">'+esc(m.status)+'</span></div></div>'+detail([...personFields.filter(x=>x[1]!=='biography').map(([l,k])=>[l,m[k]]),['Âge',m.birth?age(m.birth,m.death):'Non renseigné']])+ '<h3>Biographie</h3><p class="pre">'+esc(m.biography||'Non renseignée')+'</p>');
  body+=card('<h2>Relations familiales</h2>'+table(['Lien','Membre',...(admin?['Action']:[])],rel.map(r=>[r.kind==='conjoint'?'Conjoint':Number(id)===r.parent?'Enfant':'Parent',link(base+(admin?'/population/':'/membres/')+r.other,r.name),...(admin?[form(s,memberPath+'/relation-supprimer','<input type="hidden" name="parent" value="'+r.parent+'"><input type="hidden" name="child" value="'+r.child+'"><input type="hidden" name="kind" value="'+r.kind+'">','Retirer')]:[])]))+(admin?form(s,memberPath+'/relation',select('Type','kind',[['parent','Parent'],['enfant','Enfant'],['conjoint','Conjoint']])+select('Personne','other',(await all('SELECT id,name FROM bk_members WHERE id<>? AND archived=0 ORDER BY name',id)).map(r=>[r.id,r.name])),'Ajouter le lien'):''));
  body+=card('<h2>Chronologie</h2>'+ (admin?btn(base+'/faits/nouveau?member='+id,'+ Ajouter un fait'):'')+table(['Date','Fait','Description'],facts.filter(r=>admin||r.public).map(r=>[esc(r.date),admin?link(base+'/'+r.module+'/'+r.id,r.title):esc(r.title),esc(r.description)])));
  body+=card('<h2>Photographies et documents</h2><div class="grid gallery">'+visible.map(x=>'<div>'+ (x.mime.startsWith('image/')?'<img src="/media/'+x.id+'" alt="'+esc(x.title)+'">':link('/media/'+x.id,'Ouvrir le document'))+'<p>'+esc(x.title)+'</p></div>').join('')+'</div>'+(admin?form(s,memberPath+'/upload',field('Titre / type de document','title')+'<label>Fichier PDF ou image (10 Mo maximum)<input type="file" name="file" accept="image/jpeg,image/png,image/webp,application/pdf" required></label>'+checked('Autoriser la consultation familiale (images uniquement)','shared',0),'Importer','enctype="multipart/form-data"'):''));
  if(admin)body+=card('<h2>Administration du compte</h2><p>Abonnement : '+esc(m.expiry||'Non souscrit')+'</p>'+form(s,memberPath+'/code','','Générer un nouveau code')+ '<hr>'+form(s,memberPath+'/archive','','Archiver le membre','data-confirm="Archiver ce membre ?"'));
  return render(m.name,body);
 }
 if(mod==='cotisations'){
  if(admin&&id==='nouveau'){
   if(f){
    const title=pick(f,'title'),amount=num(f,'amount');assert(title&&amount>0,'Titre et montant requis');
    const aid=Number(f.get('activity_id'))||null;if(aid)assert(await one('SELECT id FROM bk_records WHERE id=? AND archived=0',aid),'Activité inexistante');
    await run('INSERT INTO bk_campaigns(title,description,amount,target,deadline,activity_id) VALUES(?,?,?,?,?,?)',title,pick(f,'description'),amount,num(f,'target'),pick(f,'deadline'),aid);await audit(s,'Cotisation créée',title);return go(base+'/cotisations');
   }
   const activities=await all("SELECT id,title,module FROM bk_records WHERE archived=0 AND module IN ('chefferie','evenements','projets','solidarite','associations','infrastructures') ORDER BY title");
   return render('Créer une cotisation',head('Nouvelle activité de cotisation')+card(form(s,path,field('Nom de l’activité','title','','text',true)+field('Description','description','','textarea')+select('Activité de la chefferie associée','activity_id',[['','Sans association'],...activities.map(a=>[a.id,a.title])],u.searchParams.get('activity'))+field('Montant par contribution (F CFA)','amount','','number',true)+field('Objectif de collecte (F CFA)','target','0','number')+field('Date limite','deadline','','date'))));
  }
  if(id){
   const c=await one('SELECT * FROM bk_campaigns WHERE id=?',id);assert(c,'Activité inexistante',404);
   if(f){assert(admin,'Accès interdit',403);await run('UPDATE bk_campaigns SET open=? WHERE id=?',c.open?0:1,id);await audit(s,'Ouverture / fermeture cotisation',id);return go(path)}
   const sum=await one("SELECT coalesce(sum(amount),0) n FROM bk_payments WHERE campaign_id=? AND status='confirmed'",id);
   let body=head(c.title,admin?print:'')+card('<p class="pre">'+esc(c.description)+'</p>'+detail([['Montant par versement',cash(c.amount)],['Date limite',c.deadline],['Objectif',cash(c.target)],['Collecté',cash(sum.n)],['Statut',c.open?'Ouverte':'Clôturée']]));
   if(admin){const rows=await all('SELECT p.*,m.name FROM bk_payments p JOIN bk_members m ON m.id=p.member_id WHERE campaign_id=? ORDER BY p.id DESC',id);body+=card(form(s,path,'',c.open?'Clôturer la collecte':'Rouvrir la collecte')+table(['Membre','Montant','Référence','Statut'],rows.map(p=>[esc(p.name),cash(p.amount),link('/admin/paiements/'+p.id,p.reference),esc(p.status)])))}
   else if(c.open){body+=card('<h2>Participer avec Wave</h2><p>Montant : '+cash(c.amount)+'</p><p><a class="btn" href="'+WAVE+c.amount+'" target="_blank" rel="noopener noreferrer">Payer avec Wave</a></p>'+form(s,base+'/paiements','<input type="hidden" name="kind" value="contribution"><input type="hidden" name="campaign_id" value="'+c.id+'">'+field('Référence transaction Wave','reference','','text',true)+field('Observation','note','','textarea'),'Déclarer mon paiement')+'<p class="muted">La chefferie vérifie les fonds avant de confirmer le versement.</p>')}
   return render(c.title,body);
  }
  const rows=await all('SELECT c.*, (SELECT coalesce(sum(amount),0) FROM bk_payments p WHERE p.campaign_id=c.id AND p.status=\'confirmed\') collected FROM bk_campaigns c '+(admin?'':'WHERE open=1 ')+'ORDER BY c.id DESC');
  return render('Cotisations',head('Cotisations et activités de la chefferie',admin?btn(base+'/cotisations/nouveau','+ Créer une cotisation')+print:'')+'<div class="grid">'+(rows.length?rows.map(c=>card('<span class="tag">'+(c.open?'Ouverte':'Clôturée')+'</span><h2>'+esc(c.title)+'</h2><p class="pre">'+esc(c.description)+'</p><p class="price">'+cash(c.amount)+'</p><p>Collecte : '+cash(c.collected)+' / '+cash(c.target)+'</p>'+btn(base+'/cotisations/'+c.id,admin?'Gérer':'Participer'))).join(''):card('Aucune cotisation ouverte.'))+'</div>');
 }
 if(mod==='abonnement'&&!admin){
  return render('Abonnement',head('Mon abonnement')+card('<p>Situation : <strong>'+ (active(s)?'Actif jusqu’au '+esc(s.expiry):'Non actif')+'</strong></p><p>Consultation privée de vos informations et de votre famille autorisée, sans impression.</p>')+'<div class="grid">'+[['monthly','Mensuel',1100,'30 jours'],['annual','Annuel',10500,'365 jours']].map(([kind,label,amount,duration])=>card('<p class="eyebrow">'+label+'</p><div class="price">'+cash(amount)+'</div><p>'+duration+' · consultation privée</p><a class="btn" href="'+WAVE+amount+'" target="_blank" rel="noopener noreferrer">Payer avec Wave</a><hr>'+form(s,base+'/paiements','<input type="hidden" name="kind" value="'+kind+'">'+field('Référence Wave','reference','','text',true),'Déclarer le paiement'))).join('')+'</div><div class="alert">Activation uniquement après vérification du versement effectif par le Super Administrateur.</div>');
 }
 if(mod==='paiements'){
  if(f&&!admin){
   const kind=pick(f,'kind'),reference=pick(f,'reference',120),cid=kind==='contribution'?Number(f.get('campaign_id')):null;
   assert(['monthly','annual','contribution'].includes(kind)&&reference.length>=5,'Référence ou formule invalide');
   let amount=kind==='monthly'?1100:10500;
   if(kind==='contribution'){assert(cid>0,'Activité obligatoire');const c=await one('SELECT * FROM bk_campaigns WHERE id=? AND open=1',cid);assert(c,'Cotisation fermée');amount=c.amount}
   assert(!await one('SELECT id FROM bk_payments WHERE reference=?',reference),'Référence déjà enregistrée');
   await run('INSERT INTO bk_payments(member_id,kind,campaign_id,amount,reference,note) VALUES(?,?,?,?,?,?)',s.member_id,kind,cid,amount,reference,pick(f,'note'));await audit(s,'Paiement déclaré',reference);return go(base+'/paiements');
  }
  if(f&&admin){
   const status=pick(f,'status');assert(id&&['confirmed','refused'].includes(status),'Décision invalide');assert(chk(f,'verified')===1,'Confirmez la vérification effective du versement');
   const p=await one('SELECT * FROM bk_payments WHERE id=? AND status=\'pending\'',id);assert(p,'Paiement déjà traité');
   const r=await run("UPDATE bk_payments SET status=?,confirmed_at=datetime('now') WHERE id=? AND status='pending'",status,id);assert(r.meta.changes===1,'Paiement déjà traité');await audit(s,'Paiement '+status,id);return go(base+'/paiements/'+id);
  }
  const rows=await all('SELECT p.*,m.name,c.title campaign FROM bk_payments p JOIN bk_members m ON m.id=p.member_id LEFT JOIN bk_campaigns c ON c.id=p.campaign_id WHERE '+(admin?'1=1':'p.member_id=?')+(id?' AND p.id=?':'')+' ORDER BY p.id DESC',...(!admin?[s.member_id]:[]),...(id?[id]:[]));
  const statusLabel=x=>({pending:'En attente',confirmed:'Confirmé',refused:'Refusé'}[x]||x);
  if(id){const p=rows[0];assert(p,'Paiement introuvable',404);return render('Paiement',head('Paiement n° '+p.id,admin?print:'')+card(detail([['Membre',p.name],['Objet',p.campaign||(p.kind==='monthly'?'Abonnement mensuel':'Abonnement annuel')],['Montant',cash(p.amount)],['Référence Wave',p.reference],['Statut',statusLabel(p.status)],['Date',p.created],['Observation',p.note]])+(admin&&p.status==='pending'?form(s,path,checked('J’ai vérifié le compte marchand Wave et le montant reçu (ou constaté son absence / invalidité).','verified',0)+select('Décision','status',[['confirmed','Confirmer le paiement'],['refused','Refuser le paiement']]),'Valider la décision'):'')+(p.status==='confirmed'?'<p>Reçu interne BK-P-'+p.id+'</p>':'')))}
  return render('Paiements',head(admin?'Paiements Wave':'Mes paiements',admin?print:'')+card(table(['Référence','Membre','Objet','Montant','Statut'],rows.map(p=>[link(base+'/paiements/'+p.id,p.reference),esc(p.name),esc(p.campaign||(p.kind==='monthly'?'Mensuel':'Annuel')),cash(p.amount),esc(statusLabel(p.status))]))));
 }
 if(modules[mod]){
  const title=modules[mod][0], isPublic=publicMods.includes(mod);
  assert(admin||isPublic||mod==='demandes','Accès interdit',403);
  if(!admin&&mod==='demandes'&&id==='nouveau'){
   if(f){const title=pick(f,'title');assert(title,'Objet obligatoire');await run("INSERT INTO bk_records(module,title,description,member_id,status) VALUES('demandes',?,?,?,'En attente')",title,pick(f,'description'),s.member_id);return go(base+'/demandes')}
   return render('Nouvelle demande',head('Nouvelle demande')+card(form(s,path,field('Objet','title','','text',true)+field('Description','description','','textarea',true))));
  }
  if(admin&&(id==='nouveau'||sub==='modifier')){
   const r=id==='nouveau'?{}:await one('SELECT * FROM bk_records WHERE module=? AND id=? AND archived=0',mod,id);assert(r,'Dossier introuvable',404);
   if(f){
    const title=pick(f,'title');assert(title,'Intitulé obligatoire');const mid=Number(f.get('member_id'))||null;if(mid)await getMember(mid);
    const pub=((isPublic&&!mid)||(mod==='faits'&&mid))?chk(f,'public'):0;
    const vals=[title,pick(f,'date'),pick(f,'location'),pick(f,'category'),pick(f,'description'),pick(f,'responsible'),pick(f,'status'),num(f,'amount'),mid,pub];
    if(id==='nouveau')await run('INSERT INTO bk_records(module,title,date,location,category,description,responsible,status,amount,member_id,public) VALUES(?,?,?,?,?,?,?,?,?,?,?)',mod,...vals);
    else await run('UPDATE bk_records SET title=?,date=?,location=?,category=?,description=?,responsible=?,status=?,amount=?,member_id=?,public=? WHERE module=? AND id=?',...vals,mod,id);
    await audit(s,'Enregistrement '+mod,title);return go(base+'/'+mod);
   }
   const members=await all('SELECT id,name FROM bk_members WHERE archived=0 ORDER BY name');
   return render(title,head(id==='nouveau'?'Nouveau dossier — '+title:'Modifier '+r.title)+card(form(s,path,'<div class="formgrid">'+field(modules[mod][1],'title',r.title,'text',true)+field('Date','date',r.date,'date')+field('Lieu','location',r.location)+field('Catégorie','category',r.category)+field('Responsable / source','responsible',r.responsible)+field('Statut','status',r.status)+field('Montant / budget (F CFA)','amount',r.amount||0,'number')+select('Membre concerné','member_id',[['','Aucun'],...members.map(m=>[m.id,m.name])],r.member_id||u.searchParams.get('member'))+'<div class="wide">'+field('Description, observations et détails','description',r.description,'textarea')+(isPublic?checked('Publier sur le site public (aucune donnée privée)','public',r.public):mod==='faits'?checked('Partager ce fait dans la fiche familiale autorisée','public',r.public):'')+'</div></div>')));
  }
  const conditions=admin?'':mod==='demandes'?' AND member_id=?':' AND public=1 AND member_id IS NULL';
  const params=!admin&&mod==='demandes'?[s.member_id]:[];
  if(id){
   const r=await one('SELECT * FROM bk_records WHERE module=? AND id=? AND archived=0'+conditions,mod,id,...params);assert(r,'Dossier introuvable',404);
   if(f){assert(admin&&sub==='archive','Action interdite',403);await run('UPDATE bk_records SET archived=1 WHERE id=? AND module=?',id,mod);await audit(s,'Archive '+mod,id);return go(base+'/'+mod)}
   return render(r.title,head(r.title,admin?btn(base+'/'+mod+'/'+id+'/modifier','Modifier')+print:'')+card(detail([['Catégorie',r.category],['Date',r.date],['Lieu',r.location],['Responsable / source',r.responsible],['Statut',r.status],['Montant',cash(r.amount)]])+'<h3>Description</h3><p class="pre">'+esc(r.description)+'</p>'+(admin&&r.member_id?btn(base+'/population/'+r.member_id,'Fiche du membre'):''))+(admin?card('<div class="actions">'+btn('/admin/cotisations/nouveau?activity='+id,'Créer une cotisation Wave pour cette activité')+form(s,path+'/archive','','Archiver')+'</div>'):''));
  }
  const rows=await all('SELECT * FROM bk_records WHERE module=? AND archived=0 AND (title LIKE ? OR description LIKE ?)'+conditions+' ORDER BY date DESC,id DESC',mod,'%'+q+'%','%'+q+'%',...params);
  let summary='';if(mod==='tresorerie'){const sums=await one("SELECT coalesce(sum(CASE WHEN kind='contribution' THEN amount ELSE 0 END),0) cotisations,coalesce(sum(CASE WHEN kind!='contribution' THEN amount ELSE 0 END),0) abonnements FROM bk_payments WHERE status='confirmed'");summary=card('<h3>Encaissements Wave confirmés</h3>'+detail([['Cotisations communautaires',cash(sums.cotisations)],['Abonnements numériques',cash(sums.abonnements)],['Total',cash(sums.cotisations+sums.abonnements)]])+'<p>Les écritures manuelles ci-dessous sont distinctes des paiements Wave.</p>')}
  return render(title,head(title,admin||mod==='demandes'?btn(base+'/'+mod+'/nouveau','+ Ajouter')+(admin?print:''):'')+summary+card(search(q)+table(['Titre','Date','Catégorie','Statut','Montant'],rows.map(r=>[link(base+'/'+mod+'/'+r.id,r.title),esc(r.date),esc(r.category),esc(r.status),cash(r.amount)]))));
 }
 if(admin&&mod==='rapports'){
  const rows=await all('SELECT m.id,m.name,m.sex,m.status,m.birth,m.profession,f.name family FROM bk_members m JOIN bk_families f ON f.id=m.family_id WHERE m.archived=0 ORDER BY f.name,m.name');
  return render('Rapports',head('Registre général de population',print)+card('<p>BOUAKRO · Rapport du '+new Date().toLocaleDateString('fr-FR')+' · '+rows.length+' membres</p>'+table(['Matricule','Nom','Famille','Sexe','Naissance','Profession','Statut'],rows.map(m=>[ref(m.id),link('/admin/population/'+m.id,m.name),esc(m.family),esc(m.sex),esc(m.birth),esc(m.profession),esc(m.status)])))+card('<h2>Imprimer les autres registres</h2><div class="actions">'+Object.entries(modules).map(([k,v])=>btn('/admin/'+k,v[0])).join('')+btn('/admin/paiements','Paiements')+btn('/admin/cotisations','Cotisations')+'</div>'));
 }
 if(admin&&mod==='parametres'){
  if(f){assert(env.city_kv,'KV non configuré',503);await env.city_kv.put('bk:public:description',pick(f,'description'));await audit(s,'Paramètres publics','Description');return go(path)}
  return render('Paramètres',head('Paramètres du village')+card(form(s,path,field('Présentation publique','description',await env.city_kv?.get('bk:public:description')||'','textarea')))+card('<h2>Services connectés</h2>'+detail([['D1',env.city_d1?'Configuré':'Non configuré'],['KV',env.city_kv?'Configuré':'Non configuré'],['R2',env.city_r2?'Configuré':'Non configuré'],['Wave','Lien marchand fourni'],['Tarifs','1 100 F / 30 jours · 10 500 F / 365 jours']])+'<p>Les secrets et sauvegardes se gèrent depuis Cloudflare. Voir le guide fourni.</p>'));
 }
 if(admin&&mod==='audit'){const rows=await all('SELECT * FROM bk_audit ORDER BY id DESC LIMIT 500');return render('Journal',head('Journal des opérations')+card(table(['Date','Acteur','Action','Détail'],rows.map(r=>[esc(r.created),esc(r.actor),esc(r.action),esc(r.detail)]))))}
 throw new Err('Page introuvable',404);
 }catch(e){
  const msg=e instanceof Err?e.message: /UNIQUE constraint/i.test(e.message)?'Enregistrement déjà existant.':/Cycle de filiation/.test(e.message)?'Cette relation créerait un cycle généalogique.':/no such table/i.test(e.message)?'Base D1 non initialisée : appliquez schema.sql.':'Une erreur est survenue. Vérifiez la configuration ou contactez l’administrateur.';
  if(!(e instanceof Err))console.error(e.message);
  const content=head('Attention')+'<div class="alert error">'+esc(msg)+'</div>'+btn(s?'/'+s.role+'/dashboard':'/','Retour');
  return html(s?shell(s,'Attention',content,path):page('Attention',publicHeader()+'<main class="public-content">'+content+'</main>'),e.status||500);
 }
}};
