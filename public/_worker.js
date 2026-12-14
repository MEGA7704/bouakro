const modules={
 chefferie:['Chefferie','Fonction, mandat ou décision'], quartiers:['Quartiers','Quartier ou habitation'], menages:['Ménages','Ménage'], foncier:['Foncier et patrimoine','Parcelle ou dossier'], infrastructures:['Infrastructures','Équipement ou entretien'], economie:['Économie','Activité ou entreprise'], education:['Éducation et emploi','Formation ou emploi'], solidarite:['Solidarité','Action sociale'], associations:['Associations','Organisation'], projets:['Projets de développement','Projet'], evenements:['Événements','Cérémonie ou réunion'], histoire:['Histoire et traditions','Archive historique'], faits:['Faits individuels','Fait marquant'], documents:['Documents et archives','Dossier administratif'], courriers:['Courriers et communiqués','Courrier'], demandes:['Demandes administratives','Demande'], tresorerie:['Trésorerie','Recette ou dépense']
};
const publicMods=['histoire','evenements','projets','courriers'];
const WAVE='https://pay.wave.com/m/M_ci_Enx-2JNAklk-/c/ci/?amount=';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cash=v=>Number(v||0).toLocaleString('fr-FR')+' F CFA';
const ref=id=>'BK-M-'+String(id).padStart(6,'0');
const random=()=>Array.from(crypto.getRandomValues(new Uint8Array(24)),v=>v.toString(16).padStart(2,'0')).join('');
// Seven uniformly random decimal digits, with BK as a readable separator.
// Keep the longer random() generator for sessions, CSRF tokens and storage IDs.
function randomMemberCode(){
 const value=new Uint32Array(1), limit=4290000000;
 do{crypto.getRandomValues(value)}while(value[0]>=limit);
 const digits=String(value[0]%10000000).padStart(7,'0');
 return digits.slice(0,3)+'BK'+digits.slice(3);
}
const enc=new TextEncoder();
async function digest(s){return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(s))),v=>v.toString(16).padStart(2,'0')).join('')}
async function hmac(s,key){const k=await crypto.subtle.importKey('raw',enc.encode(key),{name:'HMAC',hash:'SHA-256'},false,['sign']);return Array.from(new Uint8Array(await crypto.subtle.sign('HMAC',k,enc.encode(s))),v=>v.toString(16).padStart(2,'0')).join('')}
// RFC 6238, six digits, 30-second time steps; a valid step is consumed in D1.
function decodeBase32(secret){
 const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ234567', value=String(secret||'').toUpperCase().replace(/\s+/g,'').replace(/=+$/,'');
 if(!/^[A-Z2-7]{32,104}$/.test(value))return null;
 const bytes=[];let acc=0,bits=0;
 for(const c of value){acc=(acc<<5)|alphabet.indexOf(c);bits+=5;if(bits>=8){bits-=8;bytes.push((acc>>>bits)&255)}}
 if(bits&&(acc&((1<<bits)-1)))return null;
 return Uint8Array.from(bytes);
}
async function totpStep(secret,code,now=Date.now()){
 const bytes=decodeBase32(secret);if(!bytes)return null;
 if(!/^\d{6}$/.test(code))return null;
 const key=await crypto.subtle.importKey('raw',bytes,{name:'HMAC',hash:'SHA-1'},false,['sign']);
 const center=Math.floor(now/30000);
 for(const step of [center,center-1,center+1]){
  const counter=new Uint8Array(8);new DataView(counter.buffer).setBigUint64(0,BigInt(step));
  const mac=new Uint8Array(await crypto.subtle.sign('HMAC',key,counter)),offset=mac[mac.length-1]&15;
  const n=(new DataView(mac.buffer).getUint32(offset)&0x7fffffff)%1000000;
  if(equal(String(n).padStart(6,'0'),code))return step;
 }
 return null;
}
async function adminSessionPrefix(env){
 return 'admin.'+await hmac(JSON.stringify([norm(env.ADMIN_EMAIL),env.ADMIN_PASSWORD,env.ADMIN_TOTP_SECRET||'']),env.CODE_PEPPER)+'.';
}
const norm=v=>String(v||'').normalize('NFKD').replace(/\p{Diacritic}/gu,'').trim().replace(/\s+/g,' ').toLowerCase();
function equal(a,b){if(a.length!==b.length)return false;let d=0;for(let i=0;i<a.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return d===0}
const headers={'content-type':'text/html; charset=utf-8','cache-control':'no-store, private','x-content-type-options':'nosniff','x-frame-options':'DENY','referrer-policy':'same-origin','content-security-policy':"default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; frame-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'; object-src 'none'","permissions-policy":"camera=(), microphone=(), geolocation=()"};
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
const recordFileTypes={
 pdf:'application/pdf',jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',webp:'image/webp',
 docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
};
const fileSize=n=>Number(n)<1024*1024?Math.max(1,Math.round(Number(n)/1024))+' Ko':(Number(n)/(1024*1024)).toLocaleString('fr-FR',{maximumFractionDigits:2})+' Mo';
const fileType=m=>m.mime==='application/pdf'?'PDF':m.mime.startsWith('image/')?m.mime.substring(6).toUpperCase():'WORD';
const previewable=m=>m.mime==='application/pdf'||['image/jpeg','image/png','image/webp'].includes(m.mime);
const fileLinks=m=>'<div class="record-file-actions"><a class="btn secondary" href="/media/'+esc(m.id)+'?view=1" target="_blank" rel="noopener noreferrer">Consulter ↗</a><a class="btn secondary" href="/media/'+esc(m.id)+'?download=1">Télécharger ↓</a></div>';
const recordFiles=(rows,empty='Aucun document joint à ce dossier.')=>rows.length?'<div class="record-files">'+rows.map(m=>'<article class="record-file"><span class="record-file-type">'+esc(fileType(m))+'</span><div class="record-file-info"><strong>'+esc(m.title||m.filename)+'</strong><small>'+esc(m.filename)+' · '+esc(fileSize(m.bytes))+'</small></div>'+fileLinks(m)+'</article>').join('')+'</div>':'<p class="record-empty">'+esc(empty)+'</p>';
const memberSection=(id,title,subtitle,body,actions='')=>'<section id="'+esc(id)+'" class="card member-section"><div class="member-section-head"><div><h2>'+esc(title)+'</h2><p>'+esc(subtitle)+'</p></div>'+(actions?'<div class="actions member-section-actions">'+actions+'</div>':'')+'</div>'+body+'</section>';
const memberDetails=entries=>'<dl class="member-details">'+entries.map(([label,value])=>'<div><dt>'+esc(label)+'</dt><dd>'+esc(value===null||value===undefined||value===''?'—':value)+'</dd></div>').join('')+'</dl>';
const memberMediaLinks=(m,admin)=>admin?fileLinks(m):'<a class="btn secondary" href="/media/'+esc(m.id)+'?view=1" target="_blank" rel="noopener noreferrer">Consulter ↗</a>';
const photosGrid=(rows,admin)=>rows.length?'<div class="member-photo-grid">'+rows.map(m=>'<article class="member-photo"><a class="member-photo-preview" href="/media/'+esc(m.id)+'?view=1" target="_blank" rel="noopener noreferrer"><img loading="lazy" src="/media/'+esc(m.id)+'" alt="'+esc(m.title||m.filename)+'"></a><div class="member-photo-meta"><strong>'+esc(m.title||m.filename)+'</strong><small>'+esc(m.filename)+' · '+esc(fileSize(m.bytes))+'</small>'+(admin?'<span class="member-visibility">'+(m.shared?'Image partagée avec les proches autorisés':'Privé')+'</span>':'')+memberMediaLinks(m,admin)+'</div></article>').join('')+'</div>':'<p class="record-empty">Aucune photographie enregistrée.</p>';
const sectionForm=(number,title,subtitle,body)=>'<section class="record-section"><div class="record-section-head"><span class="record-step">'+number+'</span><div><h2>'+esc(title)+'</h2><p>'+esc(subtitle)+'</p></div></div>'+body+'</section>';
async function prepareRecordFiles(formData,fields=['documents']){
 const files=fields.flatMap(k=>formData.getAll(k)).filter(x=>typeof x!=='string'&&x.name);
 assert(files.length<=10,'Maximum 10 pièces jointes par envoi.');
 assert(files.reduce((n,f)=>n+f.size,0)<=10*1024*1024,'Maximum 10 Mo par envoi.',413);
 const prepared=[];
 for(const file of files){
  const extension=file.name.split('.').pop().toLowerCase(), mime=recordFileTypes[extension];
  assert(mime&&file.size>0,'Format non pris en charge : PDF, DOCX, JPEG, PNG ou WebP.');
  const bytes=new Uint8Array(await file.arrayBuffer());
  const ascii=(a,b)=>new TextDecoder().decode(bytes.slice(a,b));
  const valid=mime==='application/pdf'?ascii(0,5)==='%PDF-':mime==='image/jpeg'?bytes[0]===255&&bytes[1]===216&&bytes[2]===255:mime==='image/png'?bytes.slice(0,8).join(',')==='137,80,78,71,13,10,26,10':mime==='image/webp'?ascii(0,4)==='RIFF'&&ascii(8,12)==='WEBP':bytes[0]===80&&bytes[1]===75&&bytes[2]===3&&bytes[3]===4&&new TextDecoder('latin1').decode(bytes).includes('word/document.xml');
  assert(valid,'Le contenu du fichier ne correspond pas au format annoncé : '+file.name);
  const name=file.name.replace(/[\x00-\x1f\x7f]/g,'').slice(0,220)||'document.'+extension;
  prepared.push({id:random(),name,mime,bytes});
 }
 return prepared;
}
function downloadDisposition(m,download){
 const ext=Object.keys(recordFileTypes).find(k=>recordFileTypes[k]===m.mime)||'bin';
 const name=String(m.filename||('document.'+ext)).replace(/[\x00-\x1f\x7f]/g,'').toWellFormed();
 return (download?'attachment':'inline')+'; filename="document-'+m.id+'.'+ext+'"; filename*=UTF-8'+"''"+encodeURIComponent(name).replace(/['()*]/g,c=>'%'+c.charCodeAt(0).toString(16).toUpperCase());
}

class Err extends Error{constructor(m,status=400){super(m);this.status=status}}
const assert=(condition,msg,status=400)=>{if(!condition)throw new Err(msg,status)};
const active=s=>s?.role==='admin'||!!(s?.expiry&&s.expiry>new Date().toISOString().slice(0,19).replace('T',' '));
function shell(s,title,body,path){
 const admin=s.role==='admin', base=admin?'/admin':'/population';
 const nav=admin?{ 'Pilotage':[['dashboard','Tableau de bord'],['population','Population'],['familles','Familles'],['genealogie','Généalogie']], 'Administration':Object.entries(modules).map(([k,v])=>[k,v[0]]), 'Finances et archives':[['cotisations','Cotisations Wave'],['paiements','Paiements'],['rapports','Rapports'],['parametres','Paramètres'],['archives','Corbeille'],['audit','Journal des opérations']]}:{'Mon espace':[['dashboard','Tableau de bord'],['profil','Mon profil'],['descendants','Mes descendants et conjoints'],['propositions','Propositions familiales'],['abonnement','Mon abonnement'],['cotisations','Cotisations Wave'],['paiements','Mes paiements'],['demandes','Mes demandes'],['evenements','Événements'],['projets','Projets'],['courriers','Communiqués']]};
 const menu=Object.entries(nav).map(([g,items])=>'<h4>'+esc(g)+'</h4>'+items.map(([k,v])=>link(base+'/'+k,v,path.startsWith(base+'/'+k)?'active':'')).join('')).join('');
 return page(title,'<div class="shell"><aside>'+brand+menu+'</aside><div><header class="top"><button class="menu-toggle secondary" data-menu aria-label="Afficher ou masquer le menu" aria-expanded="true">☰</button>'+brand+'<div class="actions"><span class="muted">'+(admin?'Super Administrateur':esc(s.name))+'</span>'+form(s,'/logout','','Déconnexion')+'</div></header><main class="main">'+body+'</main><footer class="foot">BOUAKRO DIGITAL · Commune de Diabo · Espace '+(admin?'administratif':'privé')+'</footer></div></div>'+(!admin?'<div class="watermark" aria-hidden="true">'+esc(ref(s.member_id)+' • '+new Date().toISOString().slice(0,16))+'</div>':''),admin?'admin':'population');
}
function publicHeader(){return '<header class="public-head"><a href="/" class="public-brand">'+brand+'</a><nav aria-label="Navigation publique">'+link('/histoire','Histoire')+link('/evenements','Événements')+link('/projets','Développement')+link('/courriers','Communiqués')+link('/','Connexion','nav-login')+'</nav></header>'}
function landing(admin,loginCsrf,description,mfaEnabled){
 const links=[['01','/histoire','Histoire & traditions','Préserver la mémoire et le patrimoine de Bouakro.'],['02','/evenements','Vie du village','Retrouver les cérémonies et événements publics.'],['03','/projets','Développement','Découvrir les projets et initiatives communautaires.'],['04','/courriers','Communiqués','Consulter les informations publiées par la chefferie.']];
 return publicHeader()+
 '<main class="home-page"><div class="welcome-band"><span><i class="flag" aria-hidden="true"></i> RÉPUBLIQUE DE CÔTE D’IVOIRE</span><span>Commune de Diabo · Village de Bouakro</span></div>'+
 '<div class="landing"><section class="hero" aria-labelledby="welcome-title"><div class="hero-content"><p class="eyebrow">PORTAIL INSTITUTIONNEL DU VILLAGE</p><span class="hero-rule"></span><h1 id="welcome-title">Bienvenue à <strong>Bouakro.</strong></h1><p class="hero-tagline">Notre village, notre histoire, notre avenir.</p><p class="hero-description">'+esc(description)+'</p><div class="actions">'+link('/histoire','Découvrir notre village →','btn hero-primary')+link('/projets','Nos projets','btn hero-secondary')+'</div><div class="hero-values"><span>UNITÉ</span><span>TRANSMISSION</span><span>DÉVELOPPEMENT</span></div></div>'+
 '<figure class="chief-portrait"><div class="chief-image"><img src="/chef-bouakro.jpg" alt="Portrait du chef du village de Bouakro" width="626" height="748"></div><figcaption><span class="chief-role">CHEFFERIE TRADITIONNELLE</span><strong>KOUAKOU AMANI DENIS</strong><span>Chef du village de Bouakro</span></figcaption></figure></section>'+
 '<section class="login" aria-labelledby="login-title"><div class="login-emblem" aria-hidden="true">B</div><p class="eyebrow">PORTAIL PRIVÉ & SÉCURISÉ</p><h2 id="login-title">Accédez à votre espace</h2><p class="muted">Connectez-vous pour consulter vos informations et les services du village.</p><div class="tabs">'+link('/','Population',admin?'':'active')+link('/?connexion=admin','Super Administrateur',admin?'active':'')+'</div>'+
 '<form method="post" action="/login"><input type="hidden" name="login_csrf" value="'+esc(loginCsrf)+'"><input type="hidden" name="mode" value="'+(admin?'admin':'population')+'">'+(admin?'<label for="admin-email">Adresse électronique<input id="admin-email" name="email" type="email" autocomplete="username" required></label><div class="password-field"><label for="admin-password">Mot de passe</label><div class="password-wrap"><input id="admin-password" name="password" type="password" autocomplete="current-password" required><button type="button" class="password-toggle" data-password-toggle="admin-password" aria-pressed="false">Afficher</button></div></div>'+(mfaEnabled?'<label for="admin-otp">Code de double authentification<input id="admin-otp" name="otp" type="text" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6" required placeholder="6 chiffres"></label><p class="mfa-note">Saisissez le code temporaire de votre application d’authentification.</p>':'')+'<div class="login-options"><label class="remember"><input type="checkbox" class="check" name="remember" value="1"> Se souvenir de moi</label>'+link('/recuperation-admin','Mot de passe oublié ?')+'</div>':'<label for="family-head">Nom et prénoms du chef de famille<input id="family-head" name="head" type="text" autocomplete="username" required></label><label for="member-code">Code d’identification unique et confidentiel du membre<input id="member-code" name="code" type="password" autocomplete="current-password" placeholder="Ex. 458BK2600" autocapitalize="characters" spellcheck="false" required></label>')+'<button class="login-submit">'+(admin?'Se connecter':'Accéder à mon espace')+' <span aria-hidden="true">→</span></button></form><div class="login-help">'+(admin?'<strong>Connexion réservée à la gestion administrative.</strong>':'<p>'+link('/recuperation-code','Code d’identification oublié ?','recovery-link')+'</p><p>Seuls les membres enregistrés par la chefferie peuvent accéder à leur espace.</p>')+'</div><div class="login-secure"><span aria-hidden="true">✓</span> Vos informations personnelles sont protégées.</div></section></div>'+
 '<section class="home-services"><div class="section-heading"><div><p class="eyebrow">DÉCOUVREZ BOUAKRO</p><h2>Un village, des services, un avenir commun.</h2></div><p>Les rubriques publiques du village, accessibles à tous.</p></div><div class="services-grid">'+links.map(([n,url,label,desc])=>'<a class="service-card" href="'+url+'"><span class="service-number">'+n+'</span><h3>'+label+'</h3><p>'+desc+'</p><span class="service-link">Consulter →</span></a>').join('')+'</div></section>'+
 '<section class="chief-section"><img src="/chef-tenue-traditionnelle.jpg" alt="Le chef du village en tenue traditionnelle" width="570" height="867" loading="lazy"><div><p class="eyebrow">PATRIMOINE & IDENTITÉ</p><h2>La chefferie au service de la communauté.</h2><p>BOUAKRO DIGITAL est un espace de conservation de la mémoire familiale et villageoise, de transmission de notre patrimoine et de suivi des initiatives collectives.</p>'+link('/courriers','Consulter les communiqués de la chefferie →','btn secondary')+'</div></section></main>'+
 '<footer class="home-footer"><div>'+brand+'<p>Portail du village de Bouakro · Commune de Diabo, Côte d’Ivoire</p></div><div>'+link('/histoire','Histoire')+link('/projets','Projets')+link('/','Mon espace')+'<small>© BOUAKRO DIGITAL</small></div></footer>';
}
function age(b,d){const start=new Date(b),end=d?new Date(d):new Date();if(isNaN(start)||isNaN(end)||end<start)return 'Non renseigné';let a=end.getUTCFullYear()-start.getUTCFullYear();if(end.toISOString().slice(5,10)<start.toISOString().slice(5,10))a--;return a+' ans'}
const memberFields=[['Nom et prénoms','name'],['Sexe','sex'],['Date de naissance','birth','date'],['Lieu de naissance','birthplace'],['Résidence actuelle','residence'],['Téléphone','phone'],['Email','email','email'],['Profession','profession'],['Niveau d’études','education'],['Situation matrimoniale','marital'],['Nationalité','nationality'],['Ménage','household'],['Date de décès','death','date'],['Lieu d’inhumation','burial'],['Biographie / description','biography','textarea']];
const extendedFields=[['Village d’origine','origine'],['Adresse','adresse'],['Acte de naissance (référence)','acte'],['CNI (référence)','cni'],['Génération','generation'],['Rang de naissance','rang'],['Enfance','enfance'],['Parcours scolaire','scolarite'],['Parcours professionnel','carriere'],['Activités','activites'],['Traits de caractère','caractere'],['Réalisations','realisations'],['Contribution à la famille / communauté','contribution'],['Distinctions','distinctions'],['Témoignages','temoignages'],['Souvenirs','souvenirs']];
export default {async fetch(req,env){
 const u=new URL(req.url), path=u.pathname.replace(/\/$/,'')||'/', parts=path.split('/').filter(Boolean);
 if(['/style.css','/app.js','/village.svg','/chef-bouakro.jpg','/chef-tenue-traditionnelle.jpg'].includes(path))return env.ASSETS.fetch(req);
 const db=env.city_d1;
 const sql=(q,...args)=>{const statement=db.prepare(q);return args.length?statement.bind(...args):statement}, all=async(q,...args)=>(await sql(q,...args).all()).results, one=(q,...args)=>sql(q,...args).first(), run=(q,...args)=>sql(q,...args).run();
 // D1 enforces UNIQUE(code_hash); retry a collision, including concurrent inserts.
 const issueMemberCode=async save=>{
  assert(env.CODE_PEPPER?.length>=32,'Configurez CODE_PEPPER',503);
  for(let i=0;i<64;i++){
   const code=randomMemberCode(),hash=await hmac(code.toLowerCase(),env.CODE_PEPPER);
   if(await one('SELECT id FROM bk_members WHERE code_hash=?',hash))continue;
   // Reserve each new code permanently, so a renewed code is never reassigned.
   const reservation=await run("INSERT OR IGNORE INTO bk_settings(key,value) VALUES(?,?)",'bk:member-code:'+hash,'used');
   if(reservation.meta.changes!==1)continue;
   try{return {code,result:await save(hash)}}catch(e){
    if(!/UNIQUE constraint failed:\s*bk_members\.code_hash/i.test(String(e?.message||e)))throw e;
   }
  }
  throw new Err('Impossible de générer un code unique. Réessayez.',503);
 };
 const audit=(s,action,d)=>run('INSERT INTO bk_audit(actor,action,detail) VALUES(?,?,?)',s.role==='admin'?'admin':ref(s.member_id),action,String(d));
 let s=null;
 try{
 assert(db,'D1 non configurée. Appliquez le schéma SQL.',503);
 const token=req.headers.get('cookie')?.match(/(?:^|;\s*)bk_session=([a-f0-9]{48})(?:;|$)/)?.[1];
 if(token)s=await one('SELECT s.*,m.name,m.expiry FROM bk_sessions s LEFT JOIN bk_members m ON m.id=s.member_id WHERE token=? AND expires>? AND (s.role=\'admin\' OR m.archived=0)',await digest(token),Date.now());
 if(s?.role==='admin'){if(!env.CODE_PEPPER||!env.ADMIN_PASSWORD||!env.ADMIN_EMAIL||!s.csrf.startsWith(await adminSessionPrefix(env)))s=null;}
 let f=null;
 if(req.method==='POST'){
  // Some browsers omit Origin or send "null" on form submissions. A
  // verified CSRF token is mandatory in either case; never trust null alone.
  const source=req.headers.get('origin');
  const referer=req.headers.get('referer');
  assert(req.headers.get('sec-fetch-site')!=='cross-site','Origine non autorisée',403);
  if(source&&source!=='null')assert(source===u.origin,'Origine non autorisée',403);
  else if(referer){let origin;try{origin=new URL(referer).origin}catch{}assert(origin===u.origin,'Origine non autorisée',403)}
  const size=Number(req.headers.get('content-length')||0);assert(size<=12582912,'Fichier trop volumineux',413);
  f=await req.formData();
  if(path!=='/login'){assert(s,'Connectez-vous',401);assert(equal(pick(f,'csrf'),s.csrf),'Session invalide',403)}
 }else assert(req.method==='GET','Méthode non autorisée',405);
 if(path==='/login'&&f){
  const loginCookie=req.headers.get('cookie')?.match(/(?:^|;\s*)__Host-bk_login=([a-f0-9]{48})(?:;|$)/)?.[1];
  assert(loginCookie&&equal(pick(f,'login_csrf'),loginCookie),'Formulaire de connexion expiré. Revenez à l’accueil et réessayez.',403);
  assert(env.ADMIN_EMAIL&&env.ADMIN_PASSWORD&&env.CODE_PEPPER&&env.ADMIN_PASSWORD.length>=16&&env.CODE_PEPPER.length>=32,'Configuration de sécurité incomplète.',503);
  const key='login:'+await digest(req.headers.get('CF-Connecting-IP')||'local'), t=Math.floor(Date.now()/900000);
  await run('INSERT INTO bk_rate VALUES(?,?,1) ON CONFLICT(key) DO UPDATE SET attempts=CASE WHEN window=excluded.window THEN attempts+1 ELSE 1 END,window=excluded.window',key,t);
  const rate=await one('SELECT attempts FROM bk_rate WHERE key=?',key);assert(rate.attempts<=10,'Trop de tentatives. Réessayez dans 15 minutes.',429);
  let role='population',mid=null;
  if(f.get('mode')==='admin'){
   assert(norm(f.get('email'))===norm(env.ADMIN_EMAIL)&&equal(await digest(String(f.get('password')||'')),await digest(env.ADMIN_PASSWORD)),'Identifiants incorrects',401);
   if(env.ADMIN_TOTP_SECRET){
    assert(decodeBase32(env.ADMIN_TOTP_SECRET),'Double authentification mal configurée. Contactez le responsable Cloudflare.',503);
    const step=await totpStep(env.ADMIN_TOTP_SECRET,pick(f,'otp'));
    assert(step!==null,'Code de double authentification incorrect ou expiré.',401);
    const replayKey='bk:admin:totp:'+await hmac(env.ADMIN_TOTP_SECRET,env.CODE_PEPPER);
    const consumed=await run("INSERT INTO bk_settings(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value WHERE CAST(bk_settings.value AS INTEGER)<CAST(excluded.value AS INTEGER)",replayKey,String(step));
    assert(consumed.meta.changes===1,'Ce code a déjà été utilisé. Attendez le prochain code.',401);
   }
   role='admin';
  }else{
   const code=pick(f,'code').toLowerCase(),familyHead=norm(pick(f,'head'));
   assert(familyHead&&/^(?:[a-f0-9]{32}|[0-9]{3}bk[0-9]{4})$/.test(code),'Identifiants incorrects',401);
   // Aggregate limit by normalized family head, even across distinct IPs.
   const familyKey='login:family:'+await hmac(familyHead,env.CODE_PEPPER);
   await run('INSERT INTO bk_rate VALUES(?,?,1) ON CONFLICT(key) DO UPDATE SET attempts=CASE WHEN window=excluded.window THEN attempts+1 ELSE 1 END,window=excluded.window',familyKey,t);
   const familyRate=await one('SELECT attempts FROM bk_rate WHERE key=?',familyKey);
   assert(familyRate.attempts<=50,'Trop de tentatives. Réessayez dans 15 minutes.',429);
   const m=await one('SELECT m.id,f.head FROM bk_members m JOIN bk_families f ON f.id=m.family_id WHERE m.code_hash=? AND m.archived=0 AND f.archived=0',await hmac(code,env.CODE_PEPPER));
   assert(m&&norm(m.head)===familyHead,'Identifiants incorrects',401);mid=m.id;
  }
  const remember=role==='admin'&&chk(f,'remember')===1,ttl=remember?7*86400:8*3600;
  const csrfToken=role==='admin'?(await adminSessionPrefix(env))+random():random();
  const tok=random();await run('INSERT INTO bk_sessions VALUES(?,?,?,?,?)',await digest(tok),role,mid,csrfToken,Date.now()+ttl*1000);
  if(s)await run('DELETE FROM bk_sessions WHERE token=?',s.token);
  await audit({role,member_id:mid},'Connexion','Session ouverte');
  return go('/'+role+'/dashboard',{'set-cookie':'bk_session='+tok+'; Path=/; HttpOnly; Secure; SameSite=Strict'+(remember?'; Max-Age='+ttl:'')});
 }
 if(path==='/logout'&&f){await run('DELETE FROM bk_sessions WHERE token=?',s.token);return go('/',{'set-cookie':'bk_session=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0'})}
 if(path==='/'){
  if(s)return go('/'+s.role+'/dashboard');
  const admin=u.searchParams.get('connexion')==='admin';
  const loginCsrf=req.headers.get('cookie')?.match(/(?:^|;\s*)__Host-bk_login=([a-f0-9]{48})(?:;|$)/)?.[1]||random();
  let description='BOUAKRO, une communauté unie autour de sa mémoire, de ses traditions et de son développement.';
  try{description=await env.city_kv?.get('bk:public:description')||description}catch{}
  return html(page('Accueil',landing(admin,loginCsrf,description,Boolean(env.ADMIN_TOTP_SECRET)),'home'),200,{'set-cookie':'__Host-bk_login='+loginCsrf+'; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=1800'});
 }
 if(!f&&['/recuperation-admin','/recuperation-code'].includes(path)){
  const admin=path==='/recuperation-admin',title=admin?'Mot de passe oublié':'Code d’identification oublié';
  const recovery=admin?'<p>Le compte Super Administrateur est administré dans Cloudflare. Aucun mot de passe ne peut être envoyé ni affiché sur ce portail.</p><ol><li>Connectez-vous à votre compte Cloudflare autorisé.</li><li>Ouvrez Workers &amp; Pages, le projet Bouakro puis Paramètres → Variables et secrets.</li><li>Remplacez le secret ADMIN_PASSWORD par un nouveau mot de passe fort (16 caractères minimum), puis redéployez. Les anciennes sessions administratives seront invalidées.</li><li>Si vous avez perdu votre application d’authentification, faites renouveler ADMIN_TOTP_SECRET et reconfigurez-la.</li></ol><p>Si vous ne disposez pas de cet accès, contactez le responsable de la plateforme.</p>':'<p>Adressez-vous à la chefferie ou au responsable du registre villageois. Présentez votre identité et le nom complet de votre chef de famille. Après vérification, le Super Administrateur pourra générer un nouveau code depuis votre fiche individuelle.</p><p>Votre ancien code et vos sessions seront révoqués. Ne communiquez jamais votre code confidentiel à une tierce personne.</p>';
  return html(page(title,publicHeader()+'<main class="public-content">'+head(title)+card(recovery+'<div class="actions">'+btn(admin?'/?connexion=admin':'/','Retour à la connexion')+'</div>')+'</main>'));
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
  const m=await one('SELECT m.* FROM bk_media m LEFT JOIN bk_family_media fm ON fm.media_id=m.id LEFT JOIN bk_records r ON r.id=m.record_id WHERE m.id=? AND coalesce(fm.archived,0)=0 AND (m.record_id IS NULL OR r.archived=0)',parts[1]);assert(m,'Fichier introuvable',404);
  const download=u.searchParams.get('download')==='1',view=u.searchParams.get('view')==='1';
  assert(admin||(!m.record_id&&!download&&m.member_id&&m.shared&&await allowed(m.member_id)&&m.mime.startsWith('image/')),'Accès non autorisé',403);
  assert(env.city_r2,'R2 non configuré',503);const obj=await env.city_r2.get(m.id);assert(obj,'Fichier manquant',404);
  if(admin&&view&&!download&&!previewable(m))return render(m.title,head('Document joint')+card('<h2>'+esc(m.title)+'</h2>'+detail([['Nom du fichier',m.filename],['Format',fileType(m)],['Taille',fileSize(m.bytes)]])+'<p class="muted">Ce format nécessite une application compatible pour consulter son contenu. Téléchargez le fichier pour l’ouvrir dans Word ou LibreOffice.</p>'+btn('/media/'+m.id+'?download=1','Télécharger le document')));
  return new Response(obj.body,{headers:{...headers,'content-type':m.mime,'content-disposition':downloadDisposition(m,download||!previewable(m)||(m.mime==='application/pdf'&&!view))}});
 }
 assert(parts[0]===s.role,'Accès interdit',403);
 if(mod==='dashboard'){
  if(admin){
   // Independent static queries: one failing register must not hide the dashboard.
   const metrics=[
    ['Population','population',"SELECT COUNT(*) AS total FROM bk_members WHERE archived=0"],
    ['Familles','familles',"SELECT COUNT(*) AS total FROM bk_families WHERE archived=0"],
    ['Abonnements actifs','population',"SELECT COUNT(*) AS total FROM bk_members WHERE expiry>datetime('now') AND archived=0"],
    ['Paiements à vérifier','paiements',"SELECT COUNT(*) AS total FROM bk_payments WHERE status='pending'"],
    ['Activités de cotisation','cotisations',"SELECT COUNT(*) AS total FROM bk_campaigns WHERE open=1"],
    ['Projets','projets',"SELECT COUNT(*) AS total FROM bk_records WHERE module='projets' AND archived=0"],
    ['Cotisations encaissées','cotisations',"SELECT COALESCE(SUM(amount),0) AS total FROM bk_payments WHERE kind='contribution' AND status='confirmed'"],
    ['Abonnements encaissés','paiements',"SELECT COALESCE(SUM(amount),0) AS total FROM bk_payments WHERE kind IN ('monthly','annual') AND status='confirmed'"]
   ];
   const figures=await Promise.all(metrics.map(async([title,route,query])=>{
    try{
     const r=await one(query);
     if(!r||r.total===null||r.total===undefined||!Number.isFinite(Number(r.total)))throw new Error('Résultat agrégé absent ou invalide');
     return {title,route,n:Number(r.total),ok:true};
    }catch(e){console.error('[BOUAKRO dashboard] '+title+': '+String(e?.message||e));return {title,route,n:null,ok:false}}
   }));
   const failed=figures.filter(x=>!x.ok);
   const unavailable='<span class="metric-unavailable">Indisponible</span>';
   const notice=failed.length?'<div class="alert" role="status"><strong>Certains indicateurs n’ont pas pu être calculés.</strong><p>'+esc(failed.map(r=>r.title).join(', '))+'</p><p>Les autres registres restent accessibles. Vérifiez les journaux Cloudflare Pages et la structure D1. Aucun chiffre indisponible n’est remplacé par zéro.</p></div>':'';
   const tiles=figures.slice(0,6).map(r=>'<a class="card dashboard-stat" href="/admin/'+r.route+'"><div class="muted">'+esc(r.title)+'</div><div class="stat">'+(r.ok?esc(r.n.toLocaleString('fr-FR')):unavailable)+'</div><small>Voir le registre →</small></a>').join('');
   const finances=figures.slice(6).map(r=>card('<h3>'+esc(r.title)+'</h3><div class="price">'+(r.ok?esc(cash(r.n)):unavailable)+'</div>'+link('/admin/'+r.route,'Consulter le registre →'))).join('');
   return render('Tableau de bord',head('Tableau de bord',btn('/admin/population/nouveau','+ Ajouter un membre'))+notice+'<div class="cards">'+tiles+'</div><div class="grid">'+finances+'</div>'+card('<h2>Accès rapides</h2><div class="actions">'+btn('/admin/familles','Familles')+btn('/admin/population','Population')+btn('/admin/cotisations','Cotisations Wave')+btn('/admin/paiements','Paiements')+'</div>'));
  }
  return render('Mon espace',head('Bienvenue, '+s.name)+card('<h2>Votre abonnement</h2><p>'+ (active(s)?'Actif jusqu’au '+esc(s.expiry):'Aucun abonnement actif')+'</p>'+btn('/population/abonnement','Gérer mon abonnement'))+'<div class="grid">'+[['profil','Ma fiche'],['descendants','Ma famille'],['cotisations','Participer aux activités'],['demandes','Mes demandes']].map(([k,v])=>card('<h3>'+esc(v)+'</h3>'+btn(base+'/'+k,'Consulter'))).join('')+'</div>');
 }
 // Registre familial étendu. Toutes les requêtes de gestion sont réservées au superadministrateur.
 if(mod==='familles'&&admin&&id&&id!=='nouveau'&&sub!=='modifier'){
  const fam=await one('SELECT * FROM bk_families WHERE id=? AND archived=0',id);assert(fam,'Famille introuvable',404);
  const root=base+'/familles/'+id, section=sub||'accueil', item=parts[4], action=parts[5];
  const tabs=[['','Vue d’ensemble'],['membres','Membres'],['branches','Branches'],['faits','Faits'],['evenements','Événements'],['chronologie','Chronologie'],['galerie','Galerie'],['documents','Archives'],['arbre','Généalogie'],['rapports','Rapports & livre'],['recherche','Recherche'],['autorisations','Autorisations']];
  const wrap=(title,content,actions='')=>render(title,head(title,btn(base+'/familles','Toutes les familles')+actions)+'<p class="muted">'+esc(fam.name)+' · Chef : '+esc(fam.head)+'</p><nav class="family-tabs">'+tabs.map(([k,l])=>link(root+(k?'/'+k:''),l,(k||'accueil')===section?'selected':'')).join('')+'</nav>'+content);
  const members=await all('SELECT id,name,sex,birth,death,status,profession,biography,created FROM bk_members WHERE family_id=? AND archived=0 ORDER BY name',id);
  const branches=await all('SELECT * FROM bk_family_branches WHERE family_id=? ORDER BY name',id);
  const validMember=k=>{const v=Number(f.get(k))||null;assert(!v||members.some(m=>m.id===v),'Membre hors de cette famille');return v};
  const validBranch=k=>{const v=Number(f.get(k))||null;assert(!v||branches.some(m=>m.id===v),'Branche hors de cette famille');return v};
  const memberOpts=[['','Aucun'],...members.map(m=>[m.id,m.name])], branchOpts=[['','Aucune'],...branches.map(b=>[b.id,b.name])];
  const memberLink=mid=>{const m=members.find(x=>x.id===mid);return m?link(base+'/population/'+mid,m.name):'—'};
  const branchName=bid=>branches.find(b=>b.id===bid)?.name||'—';
  const match=(...v)=>norm(v.join(' ')).includes(norm(q));
  const dataOf=r=>{try{return JSON.parse(r?.data||'{}')}catch{return {}}};
  const categories=['Naissance','Mariage','Décès','Baptême','Études','Profession','Migration','Distinction','Santé','Tradition','Patrimoine','Témoignage','Réunion','Cérémonie','Solidarité','Autre'];
  const entryFields=[['Précision de date','precision'],['Heure','heure'],['Témoins','temoins'],['Source','source'],['Vérification','verification'],['Personnes concernées / participants','participants'],['Organisateurs','organisateurs'],['Programme','programme'],['Compte rendu','compte_rendu'],['Statut','statut'],['Observations','observations']];
  const entryRows=async()=>all('SELECT * FROM bk_family_entries WHERE family_id=? AND archived=0 ORDER BY date DESC,id DESC',id);
  const listMembers=(rows)=>table(['Matricule','Nom et prénoms','Sexe','Naissance','Âge','Statut','Profession'],rows.map(m=>[ref(m.id),memberLink(m.id),esc(m.sex),esc(m.birth),esc(m.birth?age(m.birth,m.death):'—'),esc(m.status),esc(m.profession)]));
  const rowsEntries=rows=>table(['Date','Titre','Catégorie','Membre','Lieu'],rows.map(r=>[esc(r.date||'Inconnue'),link(root+'/'+(r.kind==='evenement'?'evenements':r.kind==='archive'?'documents':'faits')+'/'+r.id,r.title),esc(r.category),memberLink(r.member_id),esc(r.location)]));
  if(section==='accueil'){
   assert(!f,'Action invalide');const entries=await entryRows(),today=new Date().toISOString().slice(5,10);
   const birthdays=members.filter(m=>m.birth&&m.status!=='Décédé').sort((a,b)=>((a.birth.slice(5)>=today?'0':'1')+a.birth.slice(5)).localeCompare((b.birth.slice(5)>=today?'0':'1')+b.birth.slice(5))).slice(0,5);
   const generations=await all("SELECT DISTINCT json_extract(d.data,'$.generation') AS g FROM bk_member_details d JOIN bk_members m ON m.id=d.member_id WHERE m.family_id=? AND m.archived=0 AND json_valid(d.data) AND coalesce(json_extract(d.data,'$.generation'),'')<>''",id);
   const tiles=[['Membres',members.length,''],['Hommes',members.filter(m=>/^(m|masculin|homme)$/i.test(m.sex)).length,'hommes'],['Femmes',members.filter(m=>/^(f|féminin|feminin|femme)$/i.test(m.sex)).length,'femmes'],['Vivants',members.filter(m=>m.status==='Vivant').length,'vivants'],['Décédés',members.filter(m=>m.status==='Décédé').length,'decedes'],['Mineurs',members.filter(m=>m.status==='Vivant'&&m.birth&&parseInt(age(m.birth,m.death))<18).length,'mineurs'],['Adultes',members.filter(m=>m.status==='Vivant'&&m.birth&&parseInt(age(m.birth,m.death))>=18).length,'adultes']];
   const tile=([l,n,k])=>'<a class="card dashboard-stat" href="'+root+'/membres'+(k?'?filtre='+k:'')+'"><div class="muted">'+l+'</div><div class="stat">'+n+'</div><small>Consulter →</small></a>';
   const legacy=await all("SELECT r.*,m.name FROM bk_records r JOIN bk_members m ON m.id=r.member_id WHERE m.family_id=? AND m.archived=0 AND r.archived=0 AND r.module IN ('faits','evenements') ORDER BY r.date DESC LIMIT 10",id);
   const photo=await all("SELECT m.* FROM bk_media m LEFT JOIN bk_family_media fm ON fm.media_id=m.id LEFT JOIN bk_members p ON p.id=m.member_id WHERE (fm.family_id=? OR (fm.family_id IS NULL AND p.family_id=? AND p.archived=0)) AND coalesce(fm.archived,0)=0 AND m.mime LIKE 'image/%' ORDER BY m.created DESC LIMIT 6",id,id);
   return wrap('Tableau de bord familial','<div class="cards">'+tiles.map(tile).join('')+'<a class="card dashboard-stat" href="'+root+'/branches"><div class="muted">Branches</div><div class="stat">'+branches.length+'</div></a><a class="card dashboard-stat" href="'+root+'/arbre"><div class="muted">Générations renseignées</div><div class="stat">'+generations.length+'</div></a></div>'+card('<h2>Présentation</h2>'+detail([['Quartier',fam.neighborhood],['Contact',fam.contact]])+'<p class="pre">'+esc(fam.history||'Histoire à documenter')+'</p>')+'<div class="grid">'+card('<h2>Anniversaires à venir</h2>'+table(['Membre','Jour / mois'],birthdays.map(m=>[memberLink(m.id),esc(m.birth.slice(5))])))+card('<h2>Événements à venir</h2>'+rowsEntries(entries.filter(r=>r.kind==='evenement'&&r.date>=new Date().toISOString().slice(0,10)).reverse().slice(0,5)))+'</div>'+card('<h2>Dernières inscriptions</h2>'+listMembers([...members].sort((a,b)=>b.id-a.id).slice(0,5)))+card('<h2>Dernières archives familiales</h2>'+rowsEntries(entries.slice(0,8))+table(['Date','Registre villageois existant'],legacy.map(r=>[esc(r.date),link(base+'/'+r.module+'/'+r.id,r.title)])))+card('<h2>Dernières photographies</h2><div class="grid gallery">'+photo.map(m=>'<a href="/media/'+esc(m.id)+'"><img src="/media/'+esc(m.id)+'" alt="'+esc(m.title)+'"></a>').join('')+'</div>'),btn(root+'/modifier','Modifier la famille')+print);
  }
  if(section==='membres'){
   assert(!f,'Action invalide');const filter=u.searchParams.get('filtre')||'', branch=Number(u.searchParams.get('branche'))||0;
   const assignments=await all('SELECT member_id,branch_id FROM bk_member_details WHERE branch_id IN (SELECT id FROM bk_family_branches WHERE family_id=?)',id);
   const filters={hommes:m=>/^(m|masculin|homme)$/i.test(m.sex),femmes:m=>/^(f|féminin|feminin|femme)$/i.test(m.sex),vivants:m=>m.status==='Vivant',decedes:m=>m.status==='Décédé',mineurs:m=>m.status==='Vivant'&&m.birth&&parseInt(age(m.birth,m.death))<18,adultes:m=>m.status==='Vivant'&&m.birth&&parseInt(age(m.birth,m.death))>=18};
   const rows=members.filter(m=>match(m.name,m.profession,m.status)&&(!filters[filter]||filters[filter](m))&&(!branch||assignments.some(a=>a.member_id===m.id&&a.branch_id===branch)));
   return wrap('Membres de la famille',card('<form method="get" class="formgrid">'+field('Recherche','q',q)+select('Filtre','filtre',[['','Tous'],...Object.keys(filters).map(k=>[k,k])],filter)+select('Branche','branche',[['','Toutes'],...branchOpts.slice(1)],branch)+'<button>Filtrer</button></form>'+listMembers(rows)),btn(base+'/population/nouveau?family='+id,'+ Ajouter un membre')+print);
  }
  if(section==='branches'){
   const b=item&&item!=='nouveau'?branches.find(x=>String(x.id)===item):{};assert(b,'Branche introuvable',404);
   if(f){const name=pick(f,'name');assert(name,'Nom obligatoire');const vals=[name,pick(f,'reference'),validMember('ancestor_id'),validMember('responsible_id'),pick(f,'history',100000)];
    if(item&&item!=='nouveau')await run('UPDATE bk_family_branches SET name=?,reference=?,ancestor_id=?,responsible_id=?,history=? WHERE id=? AND family_id=?',...vals,item,id);
    else await run('INSERT INTO bk_family_branches(name,reference,ancestor_id,responsible_id,history,family_id) VALUES(?,?,?,?,?,?)',...vals,id);
    await audit(s,'Branche familiale',id);return go(root+'/branches')}
   if(item)return wrap('Branche familiale',card(form(s,path,'<div class="formgrid">'+field('Nom','name',b.name,'text',true)+field('Référence','reference',b.reference)+select('Ancêtre','ancestor_id',memberOpts,b.ancestor_id)+select('Responsable','responsible_id',memberOpts,b.responsible_id)+field('Histoire et description','history',b.history,'textarea')+'</div>'))+(b.id?card(btn(root+'/membres?branche='+b.id,'Membres de cette branche')+(b.ancestor_id?btn(base+'/genealogie/'+b.ancestor_id,'Arbre de la branche'):'')):''));
   return wrap('Branches familiales',card(table(['Branche','Référence','Ancêtre','Responsable'],branches.map(b=>[link(root+'/branches/'+b.id,b.name),esc(b.reference),memberLink(b.ancestor_id),memberLink(b.responsible_id)]))),btn(root+'/branches/nouveau','+ Nouvelle branche')+print);
  }
  if(['faits','evenements','documents','chronologie'].includes(section)){
   const kind=section==='faits'?'fait':section==='evenements'?'evenement':section==='documents'?'archive':null;
   const entries=await entryRows();const r=item&&item!=='nouveau'?entries.find(x=>String(x.id)===item&&(kind===x.kind||kind==='fait'&&x.kind==='temoignage')):{};assert(r,'Archive introuvable',404);
   if(f){assert(kind,'Action invalide');if(action==='archiver'){await run('UPDATE bk_family_entries SET archived=1 WHERE family_id=? AND id=?',id,item);await audit(s,'Archive familiale classée',item);return go(root+'/'+section)}
    const title=pick(f,'title');assert(title,'Titre obligatoire');const k=kind==='fait'&&pick(f,'kind')==='temoignage'?'temoignage':kind;
    const data=Object.fromEntries(entryFields.map(([l,k])=>[k,pick(f,k,100000)]));
    const vals=[k,title,pick(f,'date'),pick(f,'category'),pick(f,'location'),pick(f,'description',100000),validMember('member_id'),validBranch('branch_id'),JSON.stringify(data),chk(f,'shared')&&Number(f.get('member_id'))?1:0];
    if(item&&item!=='nouveau')await run('UPDATE bk_family_entries SET kind=?,title=?,date=?,category=?,location=?,description=?,member_id=?,branch_id=?,data=?,shared=? WHERE family_id=? AND id=?',...vals,id,item);
    else await run('INSERT INTO bk_family_entries(kind,title,date,category,location,description,member_id,branch_id,data,shared,family_id) VALUES(?,?,?,?,?,?,?,?,?,?,?)',...vals,id);
    await audit(s,'Enregistrement archive familiale',id);return go(root+'/'+section)}
   if(item){const d=dataOf(r);const inputs='<div class="formgrid">'+field('Titre','title',r.title,'text',true)+(kind==='fait'?select('Type','kind',[['fait','Fait'],['temoignage','Témoignage']],r.kind):'')+field('Date (si connue)','date',r.date,'date')+select('Catégorie','category',categories.map(c=>[c,c]),r.category)+field('Lieu','location',r.location)+select('Membre','member_id',memberOpts,r.member_id)+select('Branche','branch_id',branchOpts,r.branch_id)+field('Description','description',r.description,'textarea')+entryFields.map(([l,k])=>field(l,k,d[k],['programme','compte_rendu','observations'].includes(k)?'textarea':'text')).join('')+checked('Partager le titre, la date et la description dans la fiche autorisée du membre rattaché','shared',r.shared)+'</div>';
    return wrap(r.title||'Nouvelle archive familiale',card('<p class="muted">Privé par défaut. Ne partager que les informations pour lesquelles le consentement a été vérifié. Les sources et observations restent administratives.</p>'+form(s,path,inputs))+(r.id?card(btn(root+'/galerie?entree='+r.id,'Joindre / consulter les fichiers')+form(s,path+'/archiver','','Archiver','data-confirm="Archiver cet élément ?"')):''),print)}
   const cat=u.searchParams.get('categorie')||'',mid=Number(u.searchParams.get('membre'))||0,bid=Number(u.searchParams.get('branche'))||0,from=u.searchParams.get('du')||'',to=u.searchParams.get('au')||'';
   const rows=entries.filter(r=>(!kind||r.kind===kind||kind==='fait'&&r.kind==='temoignage')&&match(r.title,r.description,r.category,r.location,r.data)&&(!cat||r.category===cat)&&(!mid||r.member_id===mid)&&(!bid||r.branch_id===bid)&&(!from||r.date>=from)&&(!to||r.date<=to));
   const legacy=await all("SELECT r.* FROM bk_records r JOIN bk_members m ON m.id=r.member_id WHERE m.family_id=? AND m.archived=0 AND r.archived=0 AND r.module IN ('faits','evenements','documents') ORDER BY r.date DESC",id);
   const oldRows=legacy.filter(r=>(section==='chronologie'||r.module===section)&&match(r.title,r.description,r.category)&&(!mid||r.member_id===mid)&&(!bid)&&(!cat||r.category===cat)&&(!from||r.date>=from)&&(!to||r.date<=to));
   let calendar='';
   if(section==='evenements'){
    const monthValue=u.searchParams.get('mois')||new Date().toISOString().slice(0,7), month=/^\d{4}-(0[1-9]|1[0-2])$/.test(monthValue)?monthValue:new Date().toISOString().slice(0,7),y=Number(month.slice(0,4)),mo=Number(month.slice(5))-1;
    const first=new Date(Date.UTC(y,mo,1)),days=new Date(Date.UTC(y,mo+1,0)).getUTCDate(),offset=(first.getUTCDay()+6)%7;
    calendar=card('<h2>Calendrier du mois</h2><form method="get">'+field('Mois','mois',month,'month')+'<button>Afficher</button></form><div class="family-calendar">'+['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'].map(d=>'<strong>'+d+'</strong>').join('')+Array.from({length:offset},()=>'<div aria-hidden="true"></div>').join('')+Array.from({length:days},(_,i)=>{const d=month+'-'+String(i+1).padStart(2,'0');return '<div><strong>'+(i+1)+'</strong>'+entries.filter(r=>r.kind==='evenement'&&r.date===d).map(r=>link(root+'/evenements/'+r.id,r.title)).join('')+'</div>'}).join('')+'</div>');
   }
   const life=section==='chronologie'&&!bid?members.filter(m=>(!mid||m.id===mid)&&match(m.name)).flatMap(m=>[['Naissance',m.birth],['Décès',m.death]].filter(([c,d])=>d&&(!cat||cat===c)&&(!from||d>=from)&&(!to||d<=to)).map(([c,d])=>({c,d,m}))).sort((a,b)=>b.d.localeCompare(a.d)):[];
   return wrap(tabs.find(t=>t[0]===section)[1],calendar+card('<form method="get" class="formgrid">'+field('Rechercher','q',q)+select('Catégorie','categorie',[['','Toutes'],...categories.map(c=>[c,c])],cat)+select('Membre','membre',memberOpts,mid)+select('Branche','branche',branchOpts,bid)+field('Du','du',from,'date')+field('Au','au',to,'date')+'<button>Filtrer</button></form>'+rowsEntries(rows))+(section==='chronologie'?card('<h2>Dates de vie issues du registre</h2>'+table(['Date','Événement','Membre'],life.map(r=>[esc(r.d),esc(r.c),memberLink(r.m.id)]))):'')+card('<h2>Registre villageois déjà existant</h2>'+table(['Date','Intitulé','Membre'],oldRows.map(r=>[esc(r.date),link(base+'/'+r.module+'/'+r.id,r.title),memberLink(r.member_id)]))), (kind?btn(root+'/'+section+'/nouveau','+ Ajouter'):'')+print);
  }
  if(section==='galerie'){
   const entries=await entryRows(), eid=Number(u.searchParams.get('entree'))||0;
   const media=await all("SELECT m.*,fm.album,fm.date,fm.location,fm.description,fm.persons,fm.entry_id,fm.branch_id,fm.archived AS hidden FROM bk_media m LEFT JOIN bk_family_media fm ON fm.media_id=m.id LEFT JOIN bk_members p ON p.id=m.member_id WHERE (fm.family_id=? OR (fm.family_id IS NULL AND p.family_id=? AND p.archived=0)) AND coalesce(fm.archived,0)=0 ORDER BY m.created DESC",id,id);
   if(f){
    assert(env.city_r2,'R2 non configuré',503);
    const mid=validMember('member_id'),bid=validBranch('branch_id'),entry=Number(f.get('entry_id'))||null;assert(!entry||entries.some(r=>r.id===entry),'Archive hors de la famille');
    const metadata=[id,entry,bid,pick(f,'album'),pick(f,'date'),pick(f,'location'),pick(f,'description',100000),pick(f,'persons')];
    if(item){const m=media.find(r=>r.id===item);assert(m,'Fichier introuvable',404);
     if(action==='archiver'){await db.batch([sql('UPDATE bk_media SET shared=0 WHERE id=?',item),sql('INSERT INTO bk_family_media(media_id,family_id,archived) VALUES(?,?,1) ON CONFLICT(media_id) DO UPDATE SET archived=1',item,id)]);await audit(s,'Média familial archivé',item);return go(root+'/galerie')}
     await db.batch([sql('UPDATE bk_media SET title=?,member_id=?,shared=0 WHERE id=?',pick(f,'title')||m.title,mid,item),sql('INSERT INTO bk_family_media(media_id,family_id,entry_id,branch_id,album,date,location,description,persons) VALUES(?,?,?,?,?,?,?,?,?) ON CONFLICT(media_id) DO UPDATE SET entry_id=excluded.entry_id,branch_id=excluded.branch_id,album=excluded.album,date=excluded.date,location=excluded.location,description=excluded.description,persons=excluded.persons',item,...metadata)]);await audit(s,'Média familial modifié',item);return go(root+'/galerie');
    }
    const files=f.getAll('files').filter(x=>typeof x!=='string'&&x.size);assert(files.length&&files.length<=10&&files.reduce((n,x)=>n+x.size,0)<=10*1024*1024,'Import limité à 10 fichiers et 10 Mo au total');
    const buffers=[];for(const file of files){const bytes=new Uint8Array(await file.arrayBuffer()),t=file.type,decode=(a,b)=>new TextDecoder().decode(bytes.slice(a,b));const valid=t==='image/jpeg'?bytes[0]===255&&bytes[1]===216:t==='image/png'?bytes.slice(0,4).join(',')==='137,80,78,71':t==='image/webp'?decode(0,4)==='RIFF'&&decode(8,12)==='WEBP':t==='application/pdf'?decode(0,5)==='%PDF-':t==='application/vnd.openxmlformats-officedocument.wordprocessingml.document'?bytes[0]===80&&bytes[1]===75&&bytes[2]===3&&bytes[3]===4:false;assert(valid,'Format invalide : JPEG, PNG, WebP, PDF ou DOCX');buffers.push([file,bytes])}
    for(const [file,bytes] of buffers){const key=random();await env.city_r2.put(key,bytes,{httpMetadata:{contentType:file.type}});try{await db.batch([sql('INSERT INTO bk_media(id,member_id,title,filename,mime,bytes,shared) VALUES(?,?,?,?,?,?,0)',key,mid,pick(f,'title')||file.name,file.name,file.type,file.size),sql('INSERT INTO bk_family_media(media_id,family_id,entry_id,branch_id,album,date,location,description,persons) VALUES(?,?,?,?,?,?,?,?,?)',key,...metadata)])}catch(e){await env.city_r2.delete(key);throw e}await audit(s,'Import familial',key)}
    return go(root+'/galerie');
   }
   const m=item?media.find(r=>r.id===item):{};assert(m,'Fichier introuvable',404);
   const inputs='<div class="formgrid">'+field('Titre','title',m.title)+field('Album','album',m.album)+field('Date','date',m.date,'date')+field('Lieu','location',m.location)+select('Membre','member_id',memberOpts,m.member_id)+select('Branche','branch_id',branchOpts,m.branch_id)+select('Fait / événement / archive','entry_id',[['','Aucun'],...entries.map(r=>[r.id,r.title])],m.entry_id||eid)+field('Personnes présentes','persons',m.persons)+field('Description','description',m.description,'textarea')+'</div>';
   if(item)return wrap('Modifier le média',card((m.mime.startsWith('image/')?'<img class="family-preview" src="/media/'+esc(m.id)+'" alt="'+esc(m.title)+'">':btn('/media/'+m.id,'Télécharger'))+form(s,path,inputs)+form(s,path+'/archiver','','Archiver','data-confirm="Archiver ce média ?"')),print);
   const rows=media.filter(m=>match(m.title,m.album,m.description,m.persons)&&(!eid||m.entry_id===eid));
   return wrap('Photographies et documents',card(form(s,path,inputs+'<label>Fichiers (10 Mo au total)<input type="file" name="files" multiple required accept="image/jpeg,image/png,image/webp,application/pdf,.docx"></label>','Importer','enctype="multipart/form-data"'))+card(search(q)+'<div class="grid gallery">'+rows.map(m=>'<article>'+(m.mime.startsWith('image/')?'<a href="/media/'+esc(m.id)+'"><img src="/media/'+esc(m.id)+'" alt="'+esc(m.title)+'"></a>':btn('/media/'+m.id,'Ouvrir / télécharger'))+'<h3>'+link(root+'/galerie/'+m.id,m.title)+'</h3><p>'+esc(m.album||'Sans album')+' · '+esc(m.date)+'</p>'+memberLink(m.member_id)+'</article>').join('')+'</div>'),print);
  }
  if(section==='arbre'){
   assert(!f,'Action invalide');const selected=Number(u.searchParams.get('membre'))||members[0]?.id;
   const current=members.find(m=>m.id===selected);assert(!selected||current,'Membre hors de la famille');
   const rs=await all("SELECT r.* FROM bk_relations r JOIN bk_members a ON a.id=r.parent JOIN bk_members b ON b.id=r.child WHERE a.family_id=? AND b.family_id=? AND a.archived=0 AND b.archived=0",id,id);
   let nodes=0;function tree(mid,up,depth,seen){if(depth>12||nodes++>500||seen.has(mid))return '';const m=members.find(m=>m.id===mid);if(!m)return '';const next=new Set(seen).add(mid);const other=rs.filter(r=>r.kind==='parent'&&(up?r.child===mid:r.parent===mid)).map(r=>up?r.parent:r.child);const spouse=rs.filter(r=>r.kind==='conjoint'&&(r.parent===mid||r.child===mid)).map(r=>memberLink(r.parent===mid?r.child:r.parent));
    return '<li><details open><summary>'+memberLink(mid)+'</summary>'+(spouse.length?'<p>Conjoints : '+spouse.join(' · ')+'</p>':'')+(other.length?'<ul>'+other.map(x=>tree(x,up,depth+1,next)).join('')+'</ul>':'')+'</details></li>'}
   return wrap('Arbre généalogique familial',card('<form method="get">'+select('Personne de référence','membre',memberOpts,selected)+'<button>Afficher</button></form>')+(current?card('<div class="actions"><button type="button" class="secondary" data-tree-zoom="-0.1">− Zoom</button><button type="button" class="secondary" data-tree-zoom="0.1">+ Zoom</button><button type="button" class="secondary" data-tree-expand>Tout déplier</button></div><h2>Ascendance de '+esc(current.name)+'</h2><div class="family-tree" data-tree><ul>'+tree(selected,true,0,new Set())+'</ul></div><h2>Descendance de '+esc(current.name)+'</h2><div class="family-tree" data-tree><ul>'+tree(selected,false,0,new Set())+'</ul></div><p class="muted">Cliquez sur les flèches pour déplier ou replier les branches. Limite : 12 générations et 500 nœuds par vue. Les liens hors de la famille apparaissent sur les fiches individuelles.</p>'):'<p>Aucun membre inscrit.</p>'),print);
  }
  if(section==='recherche'){
   assert(!f,'Action invalide');const entries=await entryRows();
   const files=await all("SELECT m.id,m.title,fm.album,fm.description,fm.persons FROM bk_media m LEFT JOIN bk_family_media fm ON fm.media_id=m.id LEFT JOIN bk_members p ON p.id=m.member_id WHERE (fm.family_id=? OR (fm.family_id IS NULL AND p.family_id=? AND p.archived=0)) AND coalesce(fm.archived,0)=0",id,id);
   const details=await all('SELECT d.member_id,d.data FROM bk_member_details d JOIN bk_members p ON p.id=d.member_id WHERE p.family_id=? AND p.archived=0',id);
   return wrap('Recherche dans la famille',card(search(q))+ (q?card('<h2>Membres</h2>'+listMembers(members.filter(m=>match(m.name,m.profession,m.biography,details.find(d=>d.member_id===m.id)?.data))))+card('<h2>Branches</h2>'+table(['Nom','Référence'],branches.filter(b=>match(b.name,b.reference,b.history)).map(b=>[link(root+'/branches/'+b.id,b.name),esc(b.reference)])))+card('<h2>Faits, événements et archives</h2>'+rowsEntries(entries.filter(r=>match(r.title,r.description,r.data,r.location,r.category))))+card('<h2>Médias</h2>'+table(['Titre','Album'],files.filter(m=>match(m.title,m.album,m.description,m.persons)).map(m=>[link(root+'/galerie/'+m.id,m.title),esc(m.album)]))):card('Saisissez un nom, un événement, un lieu ou un mot-clé.')));
  }
  if(section==='rapports'){
   assert(!f,'Action invalide');
   if(item==='csv'){
    const cell=v=>{let x=String(v??'');if(/^[\s]*[=+\-@\t\r]/.test(x))x="'"+x;return '"'+x.replace(/"/g,'""')+'"'};
    const csv=[['Matricule','Nom','Sexe','Naissance','Statut','Profession'],...members.map(m=>[ref(m.id),m.name,m.sex,m.birth,m.status,m.profession])].map(r=>r.map(cell).join(';')).join('\r\n');
    await audit(s,'Export liste familiale',id);return new Response('\uFEFF'+csv,{headers:{...headers,'content-type':'text/csv; charset=utf-8','content-disposition':'attachment; filename="famille-'+id+'.csv"'}});
   }
   const entries=await entryRows(), bios=await all('SELECT d.* FROM bk_member_details d JOIN bk_members m ON m.id=d.member_id WHERE m.family_id=? AND m.archived=0',id);
   const bookPhotos=await all("SELECT m.id,m.title FROM bk_media m LEFT JOIN bk_family_media fm ON fm.media_id=m.id LEFT JOIN bk_members p ON p.id=m.member_id WHERE (fm.family_id=? OR (fm.family_id IS NULL AND p.family_id=? AND p.archived=0)) AND coalesce(fm.archived,0)=0 AND m.mime LIKE 'image/%' ORDER BY m.created DESC",id,id);
   return wrap(item==='livre'?'Livre de famille':'Rapports de famille',card('<div class="actions">'+btn(root+'/rapports/csv','Exporter la liste (CSV / Excel)')+btn(root+'/rapports/livre','Livre de famille')+print+'</div><p class="muted">Choisissez le format A4 ou A5, l’orientation et le PDF dans la boîte d’impression du navigateur.</p>')+(item==='livre'?card('<div class="book-cover"><span class="mark">B</span><p class="eyebrow">Mémoire et transmission</p><h1>'+esc(fam.name)+'</h1><p>BOUAKRO DIGITAL · Livre familial</p><p>'+esc(new Date().toLocaleDateString('fr-FR'))+'</p></div>')+card('<h2>Sommaire</h2><p>1. Histoire · 2. Branches · 3. Biographies · 4. Chronologie · 5. Photographies</p><h2>Préface</h2><p>Ce livre conserve la mémoire de la famille pour les générations présentes et futures.</p><h2>Histoire de la famille</h2><p class="pre">'+esc(fam.history)+'</p><h2>Branches</h2>'+branches.map(b=>'<h3>'+esc(b.name)+'</h3><p class="pre">'+esc(b.history)+'</p>').join(''))+members.map(m=>card('<h2>'+memberLink(m.id)+'</h2>'+detail([['Naissance',m.birth],['Statut',m.status],['Profession',m.profession]])+'<p class="pre">'+esc(m.biography)+'</p>'+detail(extendedFields.filter(([l,k])=>!['adresse','acte','cni'].includes(k)).map(([l,k])=>[l,dataOf(bios.find(b=>b.member_id===m.id))[k]]))+btn(root+'/arbre?membre='+m.id,'Arbre généalogique'))).join('')+card('<h2>Chronologie & témoignages</h2>'+rowsEntries(entries))+card('<h2>Album de famille</h2><div class="grid gallery">'+bookPhotos.map(p=>'<figure><img src="/media/'+esc(p.id)+'" alt="'+esc(p.title)+'"><figcaption>'+esc(p.title)+'</figcaption></figure>').join('')+'</div>'):'')+card('<h2>Registre des membres</h2>'+listMembers(members)),print);
  }
  if(section==='autorisations'){
   if(f){
    if(item&&action==='traiter'){const status=pick(f,'status');assert(['approved','refused'].includes(status),'Statut invalide');const submission=await one("SELECT * FROM bk_family_submissions WHERE id=? AND family_id=? AND status='pending'",item,id);assert(submission,'Proposition introuvable',404);if(status==='approved'){await db.batch([sql("INSERT INTO bk_family_entries(family_id,member_id,kind,title,description) SELECT family_id,author_id,'fait',title,description FROM bk_family_submissions WHERE id=? AND family_id=? AND status='pending'",item,id),sql("UPDATE bk_family_submissions SET status=? WHERE id=? AND family_id=? AND status='pending'",status,item,id)])}else await run("UPDATE bk_family_submissions SET status=? WHERE id=? AND family_id=? AND status='pending'",status,item,id);await audit(s,'Proposition familiale traitée',item);return go(root+'/autorisations')}
    const mid=validMember('member_id'),role=pick(f,'role');assert(mid&&['administrateur','contributeur','lecteur','retirer'].includes(role),'Autorisation invalide');
    if(role==='retirer')await run('DELETE FROM bk_family_access WHERE member_id=? AND family_id=?',mid,id);
    else await run('INSERT INTO bk_family_access(member_id,family_id,role) VALUES(?,?,?) ON CONFLICT(member_id) DO UPDATE SET family_id=excluded.family_id,role=excluded.role',mid,id,role);
    await audit(s,'Autorisation familiale',mid);return go(root+'/autorisations');
   }
   const grants=await all('SELECT * FROM bk_family_access WHERE family_id=?',id),subs=await all('SELECT * FROM bk_family_submissions WHERE family_id=? ORDER BY id DESC',id);
   return wrap('Autorisations et propositions',card('<p>Les administrateurs familiaux et contributeurs peuvent soumettre des propositions via leur compte actif. Le Super Administrateur valide les modifications. Les lecteurs restent soumis aux droits individuels ; aucune autorisation ne donne accès aux fiches privées d’un tiers.</p>'+form(s,path,select('Membre','member_id',memberOpts)+select('Rôle','role',[['administrateur','Administrateur familial'],['contributeur','Contributeur'],['lecteur','Lecteur'],['retirer','Retirer l’autorisation']]))+table(['Membre','Rôle'],grants.map(g=>[memberLink(g.member_id),esc(g.role)])))+card('<h2>Propositions à contrôler</h2>'+table(['Auteur','Titre','Description','Statut / décision'],subs.map(r=>[memberLink(r.author_id),esc(r.title),esc(r.description),esc(r.status)+(r.status==='pending'?form(s,path+'/'+r.id+'/traiter',select('Décision','status',[['approved','Approuver'],['refused','Refuser']]),'Valider la décision'):'')]))));
  }
  throw new Err('Rubrique familiale introuvable',404);
 }
 if(!admin&&mod==='propositions'){
  assert(active(s),'Abonnement requis',403);
  const grant=await one('SELECT a.* FROM bk_family_access a JOIN bk_members m ON m.id=a.member_id AND m.family_id=a.family_id JOIN bk_families g ON g.id=a.family_id WHERE a.member_id=? AND m.archived=0 AND g.archived=0',s.member_id);
  assert(grant&&['administrateur','contributeur'].includes(grant.role),'Autorisation familiale requise',403);
  if(f){const title=pick(f,'title'),description=pick(f,'description',100000);assert(title&&description,'Titre et description obligatoires');await run('INSERT INTO bk_family_submissions(family_id,author_id,title,description) VALUES(?,?,?,?)',grant.family_id,s.member_id,title,description);await audit(s,'Proposition familiale',s.member_id);return go(path)}
  const rows=await all('SELECT * FROM bk_family_submissions WHERE author_id=? AND family_id=? ORDER BY id DESC',s.member_id,grant.family_id);
  return render('Propositions familiales',head('Mes propositions familiales')+card(form(s,path,field('Titre','title','','text',true)+field('Proposition de fait, événement ou correction','description','','textarea',true),'Soumettre pour validation'))+card(table(['Date','Titre','Statut'],rows.map(r=>[esc(r.created),esc(r.title),esc(r.status)]))));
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
     const {code,result:r}=await issueMemberCode(hash=>run('INSERT INTO bk_members('+cols.join(',')+',code_hash) VALUES('+cols.concat('code_hash').map(()=>'?').join(',')+')',...vals,hash));
     await audit(s,'Création membre',r.meta.last_row_id);
     return render('Code confidentiel',head('Membre créé')+card('<div class="alert">Remettez ce code uniquement au membre. Il ne sera plus affiché.</div><h2>'+esc(code)+'</h2>'+btn(base+'/population/'+r.meta.last_row_id,'Ouvrir la fiche')));
    }
    await run('UPDATE bk_members SET '+cols.map(k=>k+'=?').join(',')+' WHERE id=?',...vals,id);if(Number(f.get('family_id'))!==m.family_id){await run('UPDATE bk_member_details SET branch_id=NULL WHERE member_id=?',id);await run('DELETE FROM bk_family_access WHERE member_id=?',id)}await audit(s,'Modification membre',id);return go(base+'/population/'+id);
   }
   return render('Enregistrement',head(id==='nouveau'?'Nouveau membre':'Modifier '+m.name)+card(form(s,path,'<div class="formgrid">'+select('Famille','family_id',families.map(r=>[r.id,r.name+' — '+r.head]),(m.family_id||u.searchParams.get('family')))+memberFields.map(([l,k,t])=>field(l,k,m[k],t||'text',k==='name')).join('')+select('Statut','status',[['Vivant','Vivant'],['Décédé','Décédé'],['Inconnu','Inconnu']],m.status||'Vivant')+checked('Autoriser la consultation familiale (consentement vérifié / représentant autorisé)','consent',m.consent)+'</div>')));
  }
  assert(await allowed(id),'Fiche non autorisée ou abonnement expiré',403);
  const m=await getMember(id);
  const memberPath=base+(admin?'/population/':'/membres/')+id;
  if(sub==='details'){
   assert(admin,'Accès interdit',403);
   const row=await one('SELECT * FROM bk_member_details WHERE member_id=?',id), branches=await all('SELECT id,name FROM bk_family_branches WHERE family_id=? ORDER BY name',m.family_id);
   let d={};try{d=JSON.parse(row?.data||'{}')}catch{}
   if(f){const branch=Number(f.get('branch_id'))||null;assert(!branch||branches.some(b=>b.id===branch),'Branche invalide');const next=Object.fromEntries(extendedFields.map(([l,k])=>[k,pick(f,k,100000)]));
    await run('INSERT INTO bk_member_details(member_id,branch_id,data) VALUES(?,?,?) ON CONFLICT(member_id) DO UPDATE SET branch_id=excluded.branch_id,data=excluded.data',id,branch,JSON.stringify(next));await audit(s,'Biographie enrichie',id);return go(memberPath)}
   return render('Biographie et informations complémentaires',head('Biographie de '+m.name,btn(memberPath,'Retour à la fiche'))+card(form(s,path,'<div class="formgrid">'+select('Branche familiale','branch_id',[['','Non attribuée'],...branches.map(b=>[b.id,b.name])],row?.branch_id)+extendedFields.map(([l,k],i)=>field(l,k,d[k],i>=6?'textarea':'text')).join('')+'</div>')));
  }
  if(f){
   assert(admin,'Lecture seule',403);
   if(sub==='code'){
    const {code}=await issueMemberCode(hash=>db.batch([sql('UPDATE bk_members SET code_hash=? WHERE id=?',hash,id),sql('DELETE FROM bk_sessions WHERE member_id=?',id)]));
    await audit(s,'Renouvellement code',id);return render('Code confidentiel',head('Nouveau code')+card('<h2>'+esc(code)+'</h2><p>À remettre au membre uniquement.</p>'+btn(memberPath,'Retour')));
   }
   if(sub==='relation'){
    const other=Number(f.get('other')),kind=pick(f,'kind');await getMember(other);assert(other!==m.id&&['parent','enfant','conjoint'].includes(kind),'Relation invalide');
    let a=kind==='enfant'?m.id:other,b=kind==='enfant'?other:m.id;if(kind==='conjoint'){a=Math.min(m.id,other);b=Math.max(m.id,other)}
    await run('INSERT INTO bk_relations(parent,child,kind) VALUES(?,?,?)',a,b,kind==='conjoint'?'conjoint':'parent');await audit(s,'Relation ajoutée',id);return go(memberPath);
   }
   if(sub==='upload'){
    assert(env.city_r2,'Configurez le bucket R2',503);
    const prepared=await prepareRecordFiles(f,['documents','file']);assert(prepared.length>0,'Sélectionnez au moins un fichier.');
    const title=pick(f,'title',180),share=chk(f,'shared'),staged=[];
    try{
     for(const item of prepared){await env.city_r2.put(item.id,item.bytes,{httpMetadata:{contentType:item.mime}});staged.push(item)}
     await db.batch(staged.map(item=>sql('INSERT INTO bk_media(id,member_id,title,filename,mime,bytes,shared) VALUES(?,?,?,?,?,?,?)',item.id,id,title?(staged.length>1?title+' — '+item.name:title):item.name,item.name,item.mime,item.bytes.length,share&&item.mime.startsWith('image/')?1:0)));
    }catch(e){
     for(const item of staged){try{if(!await one('SELECT id FROM bk_media WHERE id=?',item.id))await env.city_r2.delete(item.id)}catch(cleanup){console.error('Nettoyage média :',cleanup.message)}}
     throw e;
    }
    await audit(s,'Import médias individuels',staged.map(item=>item.id).join(','));
    return go(memberPath+'?media=ok#photographies');
   }
   if(sub==='relation-supprimer'){await run('DELETE FROM bk_relations WHERE parent=? AND child=? AND kind=? AND (parent=? OR child=?)',Number(f.get('parent')),Number(f.get('child')),pick(f,'kind'),id,id);return go(memberPath)}
   if(sub==='archive'){await db.batch([sql('UPDATE bk_members SET archived=1 WHERE id=?',id),sql('DELETE FROM bk_sessions WHERE member_id=?',id)]);await audit(s,'Archivage membre',id);return go(base+'/population')}
   throw new Err('Action inconnue',404);
  }
  const relations=await all("SELECT r.*,m.id other,m.name FROM bk_relations r JOIN bk_members m ON m.id=CASE WHEN r.parent=? THEN r.child ELSE r.parent END WHERE (r.parent=? OR r.child=?) AND m.archived=0",id,id,id);
  const rel=[];for(const r of relations)if(await allowed(r.other))rel.push(r);
  const facts=await all("SELECT * FROM bk_records WHERE member_id=? AND archived=0 AND (module='faits' OR module='evenements') ORDER BY date",id);
  const media=await all('SELECT m.* FROM bk_media m LEFT JOIN bk_family_media fm ON fm.media_id=m.id LEFT JOIN bk_records r ON r.id=m.record_id WHERE m.member_id=? AND coalesce(fm.archived,0)=0 AND (m.record_id IS NULL OR r.archived=0) ORDER BY m.created DESC,m.id',id);
  const visible=admin?media:media.filter(x=>!x.record_id&&x.shared&&x.mime.startsWith('image/'));
  const photos=visible.filter(x=>x.mime.startsWith('image/')),documents=visible.filter(x=>!x.mime.startsWith('image/'));
  await audit(s,'Consultation fiche',id);
  const photo=photos[0];
  const personFields=admin||m.id===s.member_id?memberFields:memberFields.filter(x=>!['phone','email','residence','household','death','burial'].includes(x[1]));
  const byKeys=keys=>personFields.filter(([l,k])=>keys.includes(k)).map(([l,k])=>[l,m[k]]);
  const detailsGroup=(title,entries)=>entries.length?'<div class="member-details-group"><h3>'+esc(title)+'</h3>'+memberDetails(entries)+'</div>':'';
  const familyFacts=await all("SELECT * FROM bk_family_entries WHERE member_id=? AND family_id=? AND archived=0"+(admin?'':' AND shared=1')+" ORDER BY date DESC",id,m.family_id);
  const accessibleFacts=facts.filter(r=>admin||r.public),children=rel.filter(r=>r.kind==='parent'&&r.parent===m.id).length;
  const extended=await one('SELECT d.*,b.name branch FROM bk_member_details d LEFT JOIN bk_family_branches b ON b.id=d.branch_id AND b.family_id=? WHERE d.member_id=?',m.family_id,id);
  let extendedData={};try{extendedData=JSON.parse(extended?.data||'{}')}catch{}
  const canDetails=admin||m.id===s.member_id;
  const nav=[['identite','Identité'],...(canDetails?[['biographie','Biographie']]:[]),['archives','Archives familiales'],['relations','Relations'],['chronologie','Chronologie'],['photographies','Photographies et documents'],...(admin?[['compte','Compte']]:[])];
  let body=head('Fiche individuelle',admin?btn(memberPath+'/modifier','Modifier la fiche')+btn('/admin/genealogie/'+id,'Arbre des descendants')+print:'')+
   '<div class="member-sheet"><section class="member-hero"><div class="member-hero-main">'+(photo?'<a class="member-hero-avatar" href="/media/'+esc(photo.id)+'?view=1" target="_blank" rel="noopener noreferrer"><img src="/media/'+esc(photo.id)+'" alt="Portrait"></a>':'<div class="member-hero-avatar member-initial">'+esc((m.name||'?')[0])+'</div>')+'<div class="member-hero-name"><p class="eyebrow">Registre de la population</p><h2>'+esc(m.name)+'</h2><p>'+esc(ref(m.id))+' · Famille '+esc(m.family)+'</p><span class="member-status">'+esc(m.status||'Non renseigné')+'</span></div></div><div class="member-hero-stats"><a href="#relations"><strong>'+rel.length+'</strong><span>Relations</span></a><a href="#chronologie"><strong>'+accessibleFacts.length+'</strong><span>Faits</span></a><a href="#photographies"><strong>'+visible.length+'</strong><span>Médias</span></a></div></section>'+
   '<nav class="member-jump" aria-label="Rubriques de la fiche">'+nav.map(([k,l])=>link('#'+k,l)).join('')+'</nav>';
  body+=memberSection('identite','Identification et état civil','Informations générales et situation personnelle.',
   detailsGroup('Identité',byKeys(['name','sex','birth','birthplace','nationality']).concat([['Âge',m.birth?age(m.birth,m.death):'Non renseigné']]))+
   detailsGroup('Situation familiale et professionnelle',byKeys(['marital','profession','education','household']).concat([['Enfants enregistrés',String(children)]]))+
   detailsGroup('Résidence et coordonnées',byKeys(['residence','phone','email']))+
   detailsGroup('Informations complémentaires d’état civil',byKeys(['death','burial']))+
   '<div class="member-narrative"><h3>Biographie générale</h3><p class="pre record-description">'+esc(m.biography||'Non renseignée')+'</p></div>');
  if(canDetails){
   const short=extendedFields.slice(0,6),long=extendedFields.slice(6);
   body+=memberSection('biographie','Biographie enrichie et informations complémentaires','Parcours de vie, origines et témoignages.',
    detailsGroup('Origines et références',[['Branche',extended?.branch],...short.map(([l,k])=>[l,extendedData[k]])])+
    '<div class="member-narratives">'+long.map(([l,k])=>'<article><h3>'+esc(l)+'</h3><p class="pre record-description">'+esc(extendedData[k]||'—')+'</p></article>').join('')+'</div>',
    admin?btn(memberPath+'/details','Compléter la fiche')+btn('/admin/familles/'+m.family_id,'Tableau de bord familial'):'');
  }
  body+=memberSection('archives','Archives et faits familiaux rattachés','Archives liées à ce membre et à sa famille.',table(['Date','Titre','Catégorie','Description'],familyFacts.map(r=>[esc(r.date),admin?link('/admin/familles/'+m.family_id+'/'+(r.kind==='evenement'?'evenements':r.kind==='archive'?'documents':'faits')+'/'+r.id,r.title):esc(r.title),esc(r.category),'<div class="pre record-description">'+esc(r.description)+'</div>'])));
  const relationEdit=admin?'<div class="member-inline-form"><h3>Ajouter une relation familiale</h3>'+form(s,memberPath+'/relation','<div class="member-relation-fields">'+select('Type de relation','kind',[['parent','Parent'],['enfant','Enfant'],['conjoint','Conjoint']])+select('Personne concernée','other',(await all('SELECT id,name FROM bk_members WHERE id<>? AND archived=0 ORDER BY name',id)).map(r=>[r.id,r.name]))+'</div>','Ajouter le lien','class="member-relation-form"')+'</div>':'';
  body+=memberSection('relations','Relations familiales','Parents, enfants et conjoints enregistrés.',table(['Lien','Membre',...(admin?['Action']:[])],rel.map(r=>[r.kind==='conjoint'?'Conjoint':Number(id)===r.parent?'Enfant':'Parent',link(base+(admin?'/population/':'/membres/')+r.other,r.name),...(admin?[form(s,memberPath+'/relation-supprimer','<input type="hidden" name="parent" value="'+r.parent+'"><input type="hidden" name="child" value="'+r.child+'"><input type="hidden" name="kind" value="'+r.kind+'">','Retirer','class="member-row-action"')]:[])]))+relationEdit);
  body+=memberSection('chronologie','Chronologie','Faits marquants et événements individuels.',table(['Date','Fait','Description'],accessibleFacts.map(r=>[esc(r.date),admin?link(base+'/'+r.module+'/'+r.id,r.title):esc(r.title),'<div class="pre record-description">'+esc(r.description)+'</div>'])),admin?btn(base+'/faits/nouveau?member='+id,'+ Ajouter un fait'):'');
  const importForm=admin?'<div class="member-upload"><h3>Importer des photographies ou des documents</h3><p class="muted">Sélectionnez plusieurs fichiers en une seule opération.</p>'+form(s,memberPath+'/upload','<div class="record-upload"><div class="member-upload-title">'+field('Titre ou type de document (facultatif)','title')+'</div><label for="member-documents">Fichiers à joindre<input id="member-documents" name="documents" type="file" accept=".pdf,.docx,.jpg,.jpeg,.png,.webp" multiple required data-record-files></label><p>PDF, Word (DOCX), JPEG, PNG, WebP · 10 fichiers maximum · 10 Mo au total par envoi.</p><p class="record-selection" data-file-selection aria-live="polite">Aucun fichier sélectionné.</p></div><div class="record-sharing">'+checked('Autoriser la consultation familiale (photographies uniquement)','shared',0)+'<small>Les PDF et documents Word restent privés. Les proches autorisés peuvent consulter les images partagées sans bouton de téléchargement.</small></div>','Importer les fichiers','enctype="multipart/form-data" class="member-upload-form"')+'</div>':'';
  body+=memberSection('photographies','Photographies et documents',photos.length+' photographie(s) · '+documents.length+' document(s)',
   (admin&&u.searchParams.get('media')==='ok'?'<div class="record-success">Les fichiers ont été enregistrés dans la fiche.</div>':'')+
   '<div class="member-media-group"><h3>Photographies <span class="tag">'+photos.length+'</span></h3>'+photosGrid(photos,admin)+'</div>'+
   (admin?'<div class="member-media-group"><h3>Documents et pièces justificatives <span class="tag">'+documents.length+'</span></h3>'+recordFiles(documents,'Aucun document enregistré sur cette fiche.')+'</div>':'')+importForm);
  if(admin)body+=memberSection('compte','Administration du compte','Gestion de l’accès et de l’archivage du membre.','<div class="member-account-grid"><div><h3>Abonnement</h3><p>'+esc(m.expiry||'Non souscrit')+'</p></div><div><h3>Code de connexion</h3><p class="muted">Remplacer le code confidentiel du membre.</p>'+form(s,memberPath+'/code','','Générer un nouveau code')+'</div><div><h3>Archivage</h3><p class="muted">Conserver la fiche hors du registre actif.</p>'+form(s,memberPath+'/archive','','Archiver le membre','data-confirm="Archiver ce membre ?" class="member-archive-form"')+'</div></div>');
  body+='</div>';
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
    // Validate every document before altering the record. Store R2 objects first
    // and attach their metadata in a single D1 batch.
    const prepared=await prepareRecordFiles(f), staged=[];
    if(prepared.length)assert(env.city_r2,'R2 non configuré',503);
    let rid=id,recordSaved=false;
    try{
     for(const item of prepared){await env.city_r2.put(item.id,item.bytes,{httpMetadata:{contentType:item.mime}});staged.push(item);}
     if(id==='nouveau'){const saved=await run('INSERT INTO bk_records(module,title,date,location,category,description,responsible,status,amount,member_id,public) VALUES(?,?,?,?,?,?,?,?,?,?,?)',mod,...vals);rid=String(saved.meta.last_row_id);}
     else await run('UPDATE bk_records SET title=?,date=?,location=?,category=?,description=?,responsible=?,status=?,amount=?,member_id=?,public=? WHERE module=? AND id=?',...vals,mod,id);
     recordSaved=true;
     if(staged.length)await db.batch(staged.map(item=>sql('INSERT INTO bk_media(id,record_id,title,filename,mime,bytes,shared) VALUES(?,?,?,?,?,?,0)',item.id,rid,item.name,item.name,item.mime,item.bytes.length)));
    }catch(e){
     // If metadata was not committed, remove only this request's unlinked R2 objects.
     for(const item of staged){try{if(!await one('SELECT id FROM bk_media WHERE id=?',item.id))await env.city_r2.delete(item.id)}catch(cleanup){console.error('Nettoyage média :',cleanup.message)}}
     if(recordSaved){console.error('Import dossier :',e.message);return go(base+'/'+mod+'/'+rid+'?import=error');}
     throw e;
    }
    await audit(s,'Enregistrement '+mod,title);return go(base+'/'+mod+'/'+rid+(staged.length?'?import=ok':''));
   }
   const members=await all('SELECT id,name FROM bk_members WHERE archived=0 ORDER BY name');
   const existing=id==='nouveau'?[]:await all('SELECT m.* FROM bk_media m LEFT JOIN bk_family_media fm ON fm.media_id=m.id WHERE m.record_id=? AND coalesce(fm.archived,0)=0 ORDER BY m.created DESC,m.id',id);
   const back=base+'/'+mod+(id==='nouveau'?'':'/'+id);
   const sharing=isPublic?checked('Publier sur le site public (aucune donnée privée)','public',r.public):mod==='faits'?checked('Partager ce fait dans la fiche familiale autorisée','public',r.public):'';
   const identification='<div class="record-grid"><div class="record-span2">'+field(modules[mod][1]+' *','title',r.title,'text',true)+'</div>'+field('Date','date',r.date,'date')+field('Catégorie','category',r.category)+field('Lieu','location',r.location)+field('Statut','status',r.status)+'</div>';
   const rattachement='<div class="record-grid">'+select('Membre concerné','member_id',[['','Aucun'],...members.map(m=>[m.id,m.name])],r.member_id||u.searchParams.get('member'))+field('Responsable / source','responsible',r.responsible)+field('Montant / budget (F CFA)','amount',r.amount||0,'number')+'</div>';
   const observations=field('Description, observations et détails','description',r.description,'textarea')+(sharing?'<div class="record-sharing">'+sharing+'<small>Les pièces jointes restent privées et réservées au Super Administrateur.</small></div>':'');
   const attachments='<div class="record-upload"><label for="record-documents">Sélectionner un ou plusieurs documents<input id="record-documents" name="documents" type="file" multiple accept=".pdf,.docx,.jpg,.jpeg,.png,.webp" data-record-files></label><p>PDF, Word (DOCX), JPEG, PNG ou WebP · 10 fichiers maximum · 10 Mo au total.</p><p class="record-selection" data-file-selection aria-live="polite">Aucun fichier sélectionné.</p></div>'+(existing.length?'<h3 class="existing-files-title">Documents déjà enregistrés ('+existing.length+')</h3>'+recordFiles(existing):'');
   const fields=sectionForm('01','Identification du dossier','Renseignez les informations essentielles.',identification)+sectionForm('02','Rattachement et suivi','Indiquez le membre, la source et le montant éventuel.',rattachement)+sectionForm('03','Description et confidentialité','Consignez les faits, leurs circonstances et vos observations.',observations)+sectionForm('04','Documents justificatifs','Les fichiers sont conservés dans les archives sécurisées.',attachments);
   return render(title,head(id==='nouveau'?'Nouveau dossier — '+title:'Modifier '+r.title,btn(back,'← Retour'))+'<div class="record-intro"><span class="tag">Registre administratif</span><p>Complétez les informations ci-dessous. Les champs marqués d’un astérisque sont obligatoires.</p></div><div class="card record-editor"><form method="post" enctype="multipart/form-data" action="'+esc(path)+'"><input type="hidden" name="csrf" value="'+esc(s.csrf)+'">'+fields+'<div class="record-footer"><span class="muted">Enregistrement sécurisé dans BOUAKRO DIGITAL</span><div class="actions">'+link(back,'Annuler','btn secondary')+'<button type="submit">Enregistrer le dossier</button></div></div></form></div>');
  }
  const conditions=admin?'':mod==='demandes'?' AND member_id=?':' AND public=1 AND member_id IS NULL';
  const params=!admin&&mod==='demandes'?[s.member_id]:[];
  if(id){
   const r=await one('SELECT * FROM bk_records WHERE module=? AND id=? AND archived=0'+conditions,mod,id,...params);assert(r,'Dossier introuvable',404);
   if(f){assert(admin&&sub==='archive','Action interdite',403);await run('UPDATE bk_records SET archived=1 WHERE id=? AND module=?',id,mod);await audit(s,'Archive '+mod,id);return go(base+'/'+mod)}
   const attachments=admin?await all('SELECT m.* FROM bk_media m LEFT JOIN bk_family_media fm ON fm.media_id=m.id WHERE m.record_id=? AND coalesce(fm.archived,0)=0 ORDER BY m.created DESC,m.id',id):[];
   const importMessage=u.searchParams.get('import')==='error'?'<div class="alert error">Le dossier a été enregistré, mais certaines pièces jointes n’ont pas pu être confirmées. Vérifiez la liste avant de réimporter.</div>':u.searchParams.get('import')==='ok'?'<div class="record-success">Dossier et documents enregistrés.</div>':'';
   return render(r.title,head(r.title,admin?btn(base+'/'+mod+'/'+id+'/modifier','Modifier')+print:'')+(admin?importMessage:'')+card(detail([['Catégorie',r.category],['Date',r.date],['Lieu',r.location],['Responsable / source',r.responsible],['Statut',r.status],['Montant',cash(r.amount)]])+'<h3>Description</h3><p class="pre record-description">'+esc(r.description)+'</p>'+(admin&&r.member_id?btn(base+'/population/'+r.member_id,'Fiche du membre'):''))+(admin?card('<div class="record-detail-head"><div><h2>Documents justificatifs</h2><p class="muted">Pièces jointes privées · '+attachments.length+' document(s)</p></div>'+btn(base+'/'+mod+'/'+id+'/modifier','+ Ajouter des documents')+'</div>'+recordFiles(attachments)):'')+(admin?card('<div class="actions">'+btn('/admin/cotisations/nouveau?activity='+id,'Créer une cotisation Wave pour cette activité')+form(s,path+'/archive','','Archiver')+'</div>'):''));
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
