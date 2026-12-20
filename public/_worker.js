// A link is stored once; the role of the related person and its inverse are
// computed from its two endpoints. Only core filiation/conjoint links enter
// the existing genealogy and authorization graph.
const categories=['Filiation directe','Fratrie','Parenté collatérale','Relations conjugales','Parenté par alliance','Adoption et tutelle','Parenté coutumière','Autre'];
// code, category, masculine/feminine/neutral labels, inverse code, symmetric
const types=[];
function pair(a,b,c,labelsA,labelsB){types.push({code:a,category:categories[c],labels:labelsA,inverse:b},{code:b,category:categories[c],labels:labelsB,inverse:a});}
function same(a,c,labels){types.push({code:a,category:categories[c],labels,inverse:a});}
pair('parent','enfant',0,['Père','Mère','Parent'],['Fils','Fille','Enfant']);
pair('grand_parent','petit_enfant',0,['Grand-père','Grand-mère','Grand-parent'],['Petit-fils','Petite-fille','Petit-enfant']);
pair('grand_parent_paternel','petit_enfant_paternel',0,['Grand-père paternel','Grand-mère paternelle','Grand-parent paternel'],['Petit-fils (lignée paternelle)','Petite-fille (lignée paternelle)','Petit-enfant (lignée paternelle)']);
pair('grand_parent_maternel','petit_enfant_maternel',0,['Grand-père maternel','Grand-mère maternelle','Grand-parent maternel'],['Petit-fils (lignée maternelle)','Petite-fille (lignée maternelle)','Petit-enfant (lignée maternelle)']);
pair('arriere_grand_parent','arriere_petit_enfant',0,['Arrière-grand-père','Arrière-grand-mère','Arrière-grand-parent'],['Arrière-petit-fils','Arrière-petite-fille','Arrière-petit-enfant']);
pair('aieul','descendant',0,['Aïeul','Aïeule','Ancêtre'],['Descendant','Descendante','Descendance']);
same('fratrie',1,['Frère','Sœur','Frère / sœur']);
pair('aine','cadet',1,['Frère aîné','Sœur aînée','Aîné(e)'],['Frère cadet','Sœur cadette','Cadet(te)']);
same('demi_paternel',1,['Demi-frère paternel','Demi-sœur paternelle','Demi-fratrie paternelle']);
same('demi_maternel',1,['Demi-frère maternel','Demi-sœur maternelle','Demi-fratrie maternelle']);
same('jumeau',1,['Frère jumeau','Sœur jumelle','Jumeau / jumelle']);
same('fratrie_adoptive',1,['Frère adoptif','Sœur adoptive','Fratrie adoptive']);
pair('oncle','neveu',2,['Oncle','Tante','Oncle / tante'],['Neveu','Nièce','Neveu / nièce']);
pair('oncle_paternel','neveu_paternel',2,['Oncle paternel','Tante paternelle','Oncle / tante paternelle'],['Neveu','Nièce','Neveu / nièce']);
pair('oncle_maternel','neveu_maternel',2,['Oncle maternel','Tante maternelle','Oncle / tante maternelle'],['Neveu','Nièce','Neveu / nièce']);
pair('grand_oncle','petit_neveu',2,['Grand-oncle','Grand-tante','Grand-oncle / grand-tante'],['Petit-neveu','Petite-nièce','Petit-neveu / petite-nièce']);
same('cousin',2,['Cousin germain','Cousine germaine','Cousin / cousine germaine']);
same('cousin_germain_issu',2,['Cousin issu de germain','Cousine issue de germain','Cousinage issu de germain']);
same('cousin_eloigne',2,['Cousin éloigné','Cousine éloignée','Cousinage éloigné']);
same('conjoint',3,['Conjoint','Conjointe','Conjoint(e)']);
same('epoux',3,['Époux','Épouse','Époux / épouse']);
same('fiance',3,['Fiancé','Fiancée','Fiancé(e)']);
same('concubin',3,['Concubin','Concubine','Concubin(e)']);
same('ex_epoux',3,['Ex-époux','Ex-épouse','Ex-époux / ex-épouse']);
same('ex_conjoint',3,['Ex-conjoint','Ex-conjointe','Ex-conjoint(e)']);
pair('veuf','conjoint_decede',3,['Veuf','Veuve','Conjoint survivant'],['Conjoint décédé','Conjointe décédée','Conjoint(e) décédé(e)']);
same('coepouse',3,['Coépouse','Coépouse','Coépouse']);
pair('beau_parent_alliance','gendre_bru',4,['Beau-père (parent du conjoint)','Belle-mère (parent du conjoint)','Parent du conjoint'],['Gendre','Bru','Gendre / bru']);
pair('beau_parent_recompose','beau_enfant',4,['Beau-père (conjoint du parent)','Belle-mère (conjointe du parent)','Conjoint du parent'],['Beau-fils (enfant du conjoint)','Belle-fille (enfant du conjoint)','Enfant du conjoint']);
same('beau_frere',4,['Beau-frère','Belle-sœur','Beau-frère / belle-sœur']);
pair('oncle_alliance','neveu_alliance',4,['Oncle par alliance','Tante par alliance','Oncle / tante par alliance'],['Neveu par alliance','Nièce par alliance','Neveu / nièce par alliance']);
same('cousin_alliance',4,['Cousin par alliance','Cousine par alliance','Cousinage par alliance']);
pair('parent_adoptif','enfant_adoptif',5,['Père adoptif','Mère adoptive','Parent adoptif'],['Fils adoptif','Fille adoptive','Enfant adoptif']);
pair('parent_accueil','enfant_accueil',5,['Père d’accueil','Mère d’accueil','Parent d’accueil'],['Fils accueilli','Fille accueillie','Enfant accueilli']);
pair('tuteur','pupille',5,['Tuteur légal','Tutrice légale','Tuteur / tutrice'],['Pupille','Pupille','Pupille']);
pair('parrain','filleul',5,['Parrain','Marraine','Parrain / marraine'],['Filleul','Filleule','Filleul(e)']);
pair('ancetre_commun','descendant_commun',6,['Ancêtre commun','Ancêtre commune','Ancêtre commun'],['Descendant','Descendante','Descendant(e)']);
for(const [code,labels] of [['fondateur',['Fondateur de famille','Fondatrice de famille','Fondateur / fondatrice']],['patriarche',['Patriarche','Matriarche','Patriarche / matriarche']],['chef_famille',['Chef de famille','Cheffe de famille','Responsable de famille']],['chef_lignage',['Chef de lignage','Cheffe de lignage','Responsable de lignage']],['chef_clan',['Chef de clan','Cheffe de clan','Responsable de clan']]])pair(code,'membre_'+code,6,labels,['Membre de la famille','Membre de la famille','Membre de la famille']);
same('parent_coutumier',6,['Parent coutumier','Parente coutumière','Parenté coutumière']);
same('lignage',6,['Parent de même lignage','Parente de même lignage','Même lignage']);
same('clan',6,['Parent de même clan','Parente de même clan','Même clan']);
same('plaisanterie',6,['Parenté à plaisanterie','Parenté à plaisanterie','Parenté à plaisanterie']);
pair('heritier','predecesseur',6,['Héritier coutumier','Héritière coutumière','Héritier coutumier'],['Prédécesseur coutumier','Prédécesseure coutumière','Prédécesseur coutumier']);
same('autre',7,['Autre relation','Autre relation','Autre relation']);
const baseTypes=types;
const natureOptions=[['','Non précisée'],['biologique','Biologique'],['legale','Légale'],['coutumiere','Coutumière'],['sociale','Sociale']];
function sexIndex(sex){const s=String(sex||'').trim().toLowerCase();return ['m','masculin','homme','male','h'].includes(s)?0:['f','feminin','féminin','femme','female'].includes(s)?1:2;}
function labelFor(t,sex){return t?.labels[sexIndex(sex)]||'Relation familiale';}
function optionLabel(t){return [...new Set(t.labels)].slice(0,2).join(' / ');}
function canonicalLink(member,other,t){return t.code===t.inverse?(member<other?[member,other,t.code]:[other,member,t.code]):t.code<t.inverse?[member,other,t.code]:[other,member,t.inverse];}
// Derive only relationships supported by explicit parent edges; a shared
// parent alone is not proof of full/half sibling status.
function inferRelations(id,edges,people){
 const parents=new Map(),children=new Map(), result=new Map();
 const add=(map,k,v)=>{if(!map.has(k))map.set(k,new Set());map.get(k).add(v)};
 for(const e of edges){add(parents,e.child,e.parent);add(children,e.parent,e.child);}
 const p=i=>[...(parents.get(i)||[])],c=i=>[...(children.get(i)||[])];
 const siblings=i=>[...new Set(p(i).flatMap(x=>c(x)))].filter(x=>x!==i);
 const set=(other,code)=>{if(other!==id&&people.has(other)&&!result.has(other))result.set(other,{other,code,...people.get(other)});};
 for(const parent of p(id)){
  for(const grand of p(parent)){const sx=sexIndex(people.get(parent)?.sex);set(grand,sx===0?'grand_parent_paternel':sx===1?'grand_parent_maternel':'grand_parent');for(const g of p(grand))set(g,'arriere_grand_parent');}
  for(const u of siblings(parent)){const sx=sexIndex(people.get(parent)?.sex);set(u,sx===0?'oncle_paternel':sx===1?'oncle_maternel':'oncle');for(const cousin of c(u))set(cousin,'cousin');}
 }
 for(const child of c(id)){for(const gc of c(child)){set(gc,'petit_enfant');for(const ggc of c(gc))set(ggc,'arriere_petit_enfant');}}
 for(const sib of siblings(id)){set(sib,'fratrie');for(const child of c(sib))set(child,'neveu');}
 for(const direct of [...p(id),...c(id)])result.delete(direct);
 return [...result.values()];
}

const modules={
 chefferie:['Chefferie','Fonction, mandat ou décision'], quartiers:['Quartiers','Quartier ou habitation'], menages:['Ménages','Ménage'], foncier:['Foncier et patrimoine','Parcelle ou dossier'], infrastructures:['Infrastructures','Équipement ou entretien'], economie:['Économie','Activité ou entreprise'], education:['Éducation et emploi','Formation ou emploi'], solidarite:['Solidarité','Action sociale'], associations:['Associations','Organisation'], projets:['Projets de développement','Projet'], evenements:['Événements','Cérémonie ou réunion'], histoire:['Histoire et traditions','Archive historique'], faits:['Faits individuels','Fait marquant'], documents:['Documents et archives','Dossier administratif'], courriers:['Courriers et communiqués','Courrier'], demandes:['Demandes administratives','Demande'], tresorerie:['Trésorerie','Recette ou dépense']
};
const registerFields={
 chefferie:[['fonction','Fonction / type d’affaire'],['nomination','Date de nomination','date'],['mandat','Durée du mandat'],['responsabilites','Responsabilités','textarea'],['reference','Référence administrative'],['pv','Procès-verbal / décisions','textarea'],['suivi','Suivi / prochaine audience','textarea']],
 quartiers:[['historique','Historique','textarea'],['superficie','Superficie (ha)','number'],['limites','Limites déclarées','textarea'],['gps','Coordonnées GPS (latitude, longitude)'],['statut_limites','Nature des limites',['Déclaratives','Vérifiées','Officiellement reconnues']]],
 menages:[['chef','Chef de ménage'],['membres','Membres / références','textarea'],['habitat','Conditions d’habitation','textarea']],
 infrastructures:[['gps','Coordonnées GPS (latitude, longitude)'],['construction','Date de construction','date'],['service','Mise en service','date'],['proprietaire','Propriétaire'],['gestionnaire','Gestionnaire'],['financement','Financement'],['capacite','Capacité'],['entretien','Entretien, pannes et interventions','textarea'],['quartier','Quartier'],['projet','Projet associé']],
 solidarite:[['nature','Nature de l’aide'],['date_demande','Date de demande','date'],['montant_demande','Montant sollicité','number'],['montant_accorde','Montant accordé','number'],['donateur','Donateur / provenance'],['distribution','Distribution / suivi','textarea']],
 associations:[['siege','Siège social'],['contact','Coordonnées'],['juridique','Statut juridique'],['recepisse','Récépissé'],['bureau','Composition du bureau','textarea'],['membres','Membres / matricules','textarea'],['activites','Activités et projets','textarea'],['ressources','Ressources financières','textarea']],
 projets:[['vote','Consultation',['Projet à voter','Projet sans vote']],['domaine','Domaine d’intervention'],['justification','Justification','textarea'],['objectifs','Objectifs','textarea'],['beneficiaires','Bénéficiaires'],['partenaires','Partenaires'],['prestataires','Prestataires'],['financement','Sources de financement'],['debut','Date de début','date'],['fin','Date prévisionnelle de fin','date'],['calendrier','Phases, tâches et calendrier','textarea'],['avancement','Avancement physique (%)','number'],['indicateurs','Indicateurs de résultats','textarea'],['difficultes','Retards et difficultés','textarea'],['vote','Mode de décision',['Projet sans vote','Projet à voter']]],
 evenements:[['organisateur','Organisateur'],['debut','Date de début','date'],['fin','Date de fin','date'],['heure','Heure de début','time'],['heure_fin','Heure de fin','time'],['programme','Programme','textarea'],['participants','Participants','textarea']],
 histoire:[['sources','Sources et témoignages','textarea'],['personnes','Personnes / familles / lieux associés','textarea']],
 faits:[['temoins','Témoins','textarea'],['sources','Sources','textarea'],['periode','Période'],['confidentialite','Niveau de confidentialité',['Privé','Famille autorisée']]],
 foncier:[['gps','Coordonnées GPS (latitude, longitude)'],['superficie','Superficie (ha)','number'],['droits','Nature des droits'],['limites','Limites déclarées','textarea'],['verification','État de vérification',['Déclaratif','Vérifié','Officiellement reconnu']]],
 economie:[['activites','Activités','textarea'],['effectif','Effectif','number']],
 education:[['niveau','Niveau / diplôme'],['organisme','Établissement / organisme']],
 courriers:[['reference','Référence administrative']]
};
const registerStatuses={infrastructures:['Fonctionnelle','Partiellement fonctionnelle','Non fonctionnelle','En construction','En réhabilitation','Abandonnée','Autres'],solidarite:['En attente','En étude','Validée','Rejetée','Attribuée'],projets:['Proposé','En cours','Suspendu','Terminé','Annulé'],evenements:['Prévu','En cours','Réalisé','Reporté','Annulé'],associations:['Active','Suspendue','Inactive']};
const registerCats={infrastructures:['Établissement scolaire','Centre de santé','Pompe hydraulique','Eau potable','Électricité','Route ou piste','Marché','Foyer polyvalent','Lieu de culte','Équipement sportif','Bâtiment administratif','Cimetière','Télécommunication','Autre'],solidarite:['Vulnérabilité','Personne âgée','Handicap','Assistance médicale','Famille endeuillée','Orphelin','Soutien scolaire','Aide alimentaire','Sinistre','Autre'],evenements:['Réunion','Assemblée générale','Funérailles','Mariage','Cérémonie traditionnelle','Fête communautaire','Manifestation culturelle','Sport','Religion','Visite officielle','Sensibilisation','Autre'],chefferie:['Fonction traditionnelle','Réunion','Conseil','Convocation','Différend','Décision','Courrier','Communiqué','Demande','Attestation','Audience','Autre']};
const customOptions=(label,key,choices,value)=>choices?select(label,key,[['','Non renseigné'],...choices.map(x=>[x,x]),...(value&&!choices.includes(value)?[[value,value]]:[])],value):field(label,key,value);
const registerMetaKey=id=>'bk:register:meta:'+id;
const officialAge="(CAST(strftime('%Y','now') AS INTEGER)-CAST(substr(m.birth,1,4) AS INTEGER)-(strftime('%m-%d','now')<substr(m.birth,6,5)))";
const villageFields=[['presentation','Présentation générale'],['geographie','Situation géographique'],['limites','Superficie et limites territoriales'],['cartographie','Cartographie et repères publics'],['territoire','Organisation territoriale'],['repartition','Répartition de la population (commentaires)'],['patrimoine','Foncier et patrimoine'],['agriculture','Agriculture et élevage'],['commerce','Commerce et économie'],['education','Éducation et formation'],['emploi','Emploi et chômage'],['sante','Santé et conditions de vie'],['infrastructures','Infrastructures et équipements'],['ressources','Ressources naturelles'],['potentiel','Potentiel de développement']];
const csvResponse=(rows,filename)=>new Response('\uFEFF'+rows.map(r=>r.map(v=>'"'+String(v??'').replace(/^[\s]*[=+@-]/,"'$&").replace(/"/g,'""')+'"').join(';')).join('\r\n'),{headers:{...headers,'content-type':'text/csv; charset=utf-8','content-disposition':'attachment; filename="'+filename+'"'}});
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
// Normalize presentation only. Both the confidential code and the registered
// family identifier (chef or matricule) remain mandatory; HMAC is unchanged.
const normalizeFamilyHead=v=>norm(v).replace(/[’‘ʼ＇`]/g,"'").replace(/[‐‑‒–—−]/g,'-').replace(/ *(['-]) */g,'$1');
function normalizeMemberCode(v){
 const code=String(v||'').normalize('NFKC').toLowerCase().replace(/[\s\u200b\ufeff‐‑‒–—−-]/gu,'');
 return /^(?:[a-f0-9]{32}|[0-9]{3}bk[0-9]{4})$/.test(code)?code:null;
}

// A public matricule is an alternative username, never a password.
function parseMatricule(v){
 const m=String(v||'').normalize('NFKC').trim().match(/^BK[-‐‑‒–—− ]*M[-‐‑‒–—− ]*(\d{1,16})$/i);
 const n=m?Number(m[1]):0;
 return Number.isSafeInteger(n)&&n>0?n:null;
}
function equal(a,b){if(a.length!==b.length)return false;let d=0;for(let i=0;i<a.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return d===0}
const headers={'content-type':'text/html; charset=utf-8','cache-control':'no-store, private','x-content-type-options':'nosniff','x-frame-options':'DENY','referrer-policy':'same-origin','content-security-policy':"default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; frame-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'; object-src 'none'","permissions-policy":"camera=(), microphone=(), geolocation=()"};
const html=(body,status=200,extra={})=>new Response(body,{status,headers:{...headers,...extra}});
const go=(path,extra={})=>new Response(null,{status:303,headers:{...headers,location:path,...extra}});
const page=(title,body,role='')=>'<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>'+esc(title)+' · BOUAKRO DIGITAL</title><link rel="icon" type="image/png" href="/logo-bouakro.png"><link rel="stylesheet" href="/style.css?v=1.4.20"><script src="/app.js?v=1.4.17" defer></script></head><body class="'+esc(role)+'">'+(role==='population'?'':printLetterhead)+body+whatsappButton+'</body></html>';
const seal='<img class="brand-seal" src="/logo-bouakro.png" alt="Sceau de la chefferie traditionnelle de Bouakro" width="56" height="56">';
const printLetterhead='<div class="print-letterhead" aria-hidden="true">'+seal+'<div><strong>BOUAKRO DIGITAL</strong><span>Chefferie traditionnelle de Bouakro · Commune de Diabo, Côte d’Ivoire</span></div></div>';
const whatsappButton='<a class="whatsapp-float no-print" href="https://wa.me/2250777041790" target="_blank" rel="noopener noreferrer" aria-label="Contacter BOUAKRO DIGITAL sur WhatsApp" title="WhatsApp : +225 07 77 04 17 90"><span aria-hidden="true">☎</span><span>WhatsApp</span></a>';
const brand='<div class="brand">'+seal+'<div>BOUAKRO DIGITAL<small>Notre village, notre avenir</small></div></div>';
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
const credentialCard=(code,m,back)=>card('<div class="alert">Remettez ces identifiants uniquement au membre. Le code confidentiel ne sera plus affiché après avoir quitté cette page.</div><div class="credentials"><h3>Identifiants de connexion Population</h3>'+detail([['Membre',m.name],['Famille',m.family],['Nom du chef à saisir',m.head],['Matricule (autre identifiant de connexion)',ref(m.id)]])+'<p class="muted">Code confidentiel à saisir</p><h2>'+esc(code)+'</h2></div>'+btn(back,'Ouvrir la fiche du membre'));
const checked=(label,name,value)=>'<label><input type="checkbox" class="check" name="'+name+'" value="1" '+(value?'checked':'')+'> '+esc(label)+'</label>';
const recordFileTypes={
 pdf:'application/pdf',jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',webp:'image/webp',
 docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
};
const fileSize=n=>Number(n)<1024*1024?Math.max(1,Math.round(Number(n)/1024))+' Ko':(Number(n)/(1024*1024)).toLocaleString('fr-FR',{maximumFractionDigits:2})+' Mo';
const fileType=m=>m.mime==='application/pdf'?'PDF':m.mime.startsWith('image/')?m.mime.substring(6).toUpperCase():'WORD';
const previewable=m=>m.mime==='application/pdf'||['image/jpeg','image/png','image/webp'].includes(m.mime);
const fileLinks=m=>'<div class="record-file-actions"><a class="btn secondary" href="/media/'+esc(m.id)+'?view=1" target="_blank" rel="noopener noreferrer">Consulter ↗</a><a class="btn secondary" href="/media/'+esc(m.id)+'?download=1">Télécharger ↓</a>'+btn('/admin/gestion-media/'+m.id,'Gérer')+'</div>';
const recordFiles=(rows,empty='Aucun document joint à ce dossier.')=>rows.length?'<div class="record-files">'+rows.map(m=>'<article class="record-file"><span class="record-file-type">'+esc(fileType(m))+'</span><div class="record-file-info"><strong>'+esc(m.title||m.filename)+'</strong><small>'+esc(m.filename)+' · '+esc(fileSize(m.bytes))+'</small></div>'+fileLinks(m)+'</article>').join('')+'</div>':'<p class="record-empty">'+esc(empty)+'</p>';
const memberSection=(id,title,subtitle,body,actions='')=>'<section id="'+esc(id)+'" class="card member-section"><div class="member-section-head"><div><h2>'+esc(title)+'</h2><p>'+esc(subtitle)+'</p></div>'+(actions?'<div class="actions member-section-actions">'+actions+'</div>':'')+'</div>'+body+'</section>';
const memberDetails=entries=>'<dl class="member-details">'+entries.map(([label,value])=>'<div><dt>'+esc(label)+'</dt><dd>'+esc(value===null||value===undefined||value===''?'—':value)+'</dd></div>').join('')+'</dl>';
const memberMediaLinks=(m,admin)=>admin?fileLinks(m):'<a class="btn secondary" href="/media/'+esc(m.id)+'?view=1" target="_blank" rel="noopener noreferrer">Consulter ↗</a>';
const photosGrid=(rows,admin)=>rows.length?'<div class="member-photo-grid">'+rows.map(m=>'<article class="member-photo"><a class="member-photo-preview" href="/media/'+esc(m.id)+'?view=1" target="_blank" rel="noopener noreferrer"><img loading="lazy" src="/media/'+esc(m.id)+'" alt="'+esc(m.title||m.filename)+'"></a><div class="member-photo-meta"><strong>'+esc(m.title||m.filename)+'</strong><small>'+esc(m.filename)+' · '+esc(fileSize(m.bytes))+'</small>'+(admin?'<span class="member-visibility">'+(m.shared?'Image partagée avec les proches autorisés':'Privé')+'</span>':'')+memberMediaLinks(m,admin)+'</div></article>').join('')+'</div>':'<p class="record-empty">Aucune photographie enregistrée.</p>';
const sectionForm=(number,title,subtitle,body,id='')=>'<section class="record-section'+(id?' census-section':'')+'"'+(id?' id="'+esc(id)+'"':'')+'><div class="record-section-head"><span class="record-step">'+number+'</span><div><h2>'+esc(title)+'</h2>'+(subtitle?'<p>'+esc(subtitle)+'</p>':'')+'</div></div>'+body+'</section>';
async function prepareOneRecordFile(file){
  const extension=file.name.split('.').pop().toLowerCase(), mime=recordFileTypes[extension];
  assert(mime&&file.size>0,'Format non pris en charge : PDF, DOCX, JPEG, PNG ou WebP.');
  const bytes=new Uint8Array(await file.arrayBuffer());
  const ascii=(a,b)=>new TextDecoder().decode(bytes.slice(a,b));
  const valid=mime==='application/pdf'?ascii(0,5)==='%PDF-':mime==='image/jpeg'?bytes[0]===255&&bytes[1]===216&&bytes[2]===255:mime==='image/png'?bytes.slice(0,8).join(',')==='137,80,78,71,13,10,26,10':mime==='image/webp'?ascii(0,4)==='RIFF'&&ascii(8,12)==='WEBP':bytes[0]===80&&bytes[1]===75&&bytes[2]===3&&bytes[3]===4&&new TextDecoder('latin1').decode(bytes).includes('word/document.xml');
  assert(valid,'Le contenu du fichier ne correspond pas au format annoncé : '+file.name);
  const name=file.name.replace(/[\x00-\x1f\x7f]/g,'').slice(0,220)||'document.'+extension;
 return {id:random(),name,mime,bytes};
}
async function prepareRecordFiles(formData,fields=['documents']){
 const files=fields.flatMap(k=>formData.getAll(k)).filter(x=>typeof x!=='string'&&x.name);
 assert(files.length<=10,'Maximum 10 pièces jointes par envoi.');
 assert(files.reduce((n,f)=>n+f.size,0)<=10*1024*1024,'Maximum 10 Mo par envoi.',413);
 const prepared=[];for(const file of files)prepared.push(await prepareOneRecordFile(file));return prepared;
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
 const groupModules=keys=>keys.map(k=>[k,modules[k][0]]);
 const nav=admin?{
  'Pilotage':[['dashboard','Tableau de bord'],['recensements','Recensements'],['rectifications','Rectifications'],['population','Population'],['familles','Familles'],['genealogie','Généalogie']],
  'Village':[['vue-village','Vue du village'],...groupModules(['chefferie','quartiers','menages','foncier','infrastructures'])],
  'Développement':groupModules(['economie','education','solidarite','associations','projets','evenements']),
  'Mémoire et documents':groupModules(['histoire','faits','documents','courriers','demandes']),
  'Finances':[...groupModules(['tresorerie']),['cotisations','Cotisations Wave'],['paiements','Paiements'],['rapports','Rapports']],
  'Administration':[['parametres','Paramètres'],['archives','Corbeille'],['audit','Journal des opérations']]
 }:{
  'Mon espace':[['dashboard','Tableau de bord'],['profil','Mon profil'],['mes-informations','Mes informations'],['descendants','Mes descendants et conjoints'],['propositions','Propositions familiales']],
  'Abonnement et paiements':[['abonnement','Mon abonnement'],['cotisations','Cotisations Wave'],['paiements','Mes paiements']],
  'Vie communautaire':[['demandes','Mes demandes'],['assistance','Assistance communautaire'],['evenements','Événements'],['projets','Projets'],['courriers','Communiqués']]
 };
 const isCurrent=url=>path===url||path.startsWith(url+'/');
 const menu=(path==='/'||(admin&&path==='/admin/dashboard')?'':link('/','Accueil','portal-nav-home'))+Object.entries(nav).map(([g,items])=>{
  const current=items.some(([k])=>isCurrent(base+'/'+k));
  return '<details class="portal-nav-group'+(current?' has-current':'')+'" name="portal-navigation"><summary>'+esc(g)+'<span class="portal-nav-chevron" aria-hidden="true">▾</span></summary><div class="portal-submenu">'+items.map(([k,v])=>{const url=base+'/'+k;return '<a href="'+esc(url)+'"'+(isCurrent(url)?' class="active" aria-current="page"':'')+'>'+esc(v)+'</a>'}).join('')+'</div></details>';
 }).join('');
 return page(title,'<div class="shell shell-horizontal"><div><header class="top">'+brand+'<nav class="portal-nav" aria-label="Menu principal">'+menu+'</nav><div class="actions portal-account"><span class="muted portal-session-identity">'+(admin?'Super Administrateur':esc(s.name))+'</span>'+(admin?'<form method="post" action="/logout"><input type="hidden" name="csrf" value="'+esc(s.csrf)+'"><button type="submit" class="admin-power-button" aria-label="Se déconnecter" title="Se déconnecter"><span aria-hidden="true">⏻</span></button></form>':form(s,'/logout','','Se déconnecter'))+'</div></header><main class="main'+((path==='/'||path==='/population/dashboard')?' portal-main':'')+'">'+body+'</main>'+(path==='/'?institutionalFooter:'<footer class="foot">BOUAKRO DIGITAL · Commune de Diabo · Espace '+(admin?'administratif':'privé')+'</footer>')+'</div></div>'+(!admin?'<div class="watermark" aria-hidden="true">'+esc(ref(s.member_id)+' • '+new Date().toISOString().slice(0,16))+'</div>':''),admin?'admin':'population');
}
// V1.3.15 : remplacement intégral demandé par le responsable du site.
 // Clé distincte : la version précédente demeure conservée dans D1 et
 // ne peut pas masquer le nouveau document lors de la première mise à jour.
const historyKey='bk:public:history-article:v1315';
const historyDefault={"title": "L’HISTOIRE DE DIABO", "subtitle": "", "sections": [{"id": "chapitre-1", "title": "LA  LEGENDE  BAOULE", "body": "D’après les sources historiques,  le royaume Denkyira subit sa défaite dans la bataille de Feyasé, en  1700. Défaits par l'armée ashanti  d'Oséï Tutu. Les Alladjra, des sujets du puissant royaume  Denkyira, à la recherche d'un refuge,  entamèrent un mouvement migratoire vers l'ouest en franchissant le fleuve Comoé. Ils furent les premiers Akan à s'installer dans les savanes du centre de la Côte d'Ivoire, en grande partie dans le Walèbo  (devenu Sakassou en 1760).\n\nLa mort d'Oséï Tutu survint en 1718 suivit d’une querelle de succession.\n\nPlus tard, en 1720, Opokou Waré reçu la faveur du conseil ashanti pour diriger le royaume.&#x20;\n\nEn 1750, Opokou Waré mourut et une querelle de succession s’imposa.  Le prétendant au trône Dakon fut tué. Pour sa sécurité et celle de ses partisans, la princesse Pokou qui serait née en 1700 prit la fuite vers l’Ouest.&#x20;\n\nLa tribu Assabou à laquelle appartenait la Pokou faisant partie de la confédération Ashanti. À leur tour ils quittèrent le Ghana suite  aux querelles de succession.\n\nBien qu'issus de royaumes rivaux au Ghana, les Ashanti et les Denkyira parlent la même langue. L'origine commune et l'identité linguistique faciliteront la fusion entre les deux peuples sur le sol ivoirien.&#x20;\n\nEn 1750 la princesse Pokou les trouva avec son peuple et une portion lui fut montrer pour leur installation. La portion attribuée contient un gros et grand arbre du nom de « walè » en baoulé. C’est ainsi qu’on les appela en baoulé « walèbofouè » les habitants de l’arbre pour distinguer les deux peuples. Cette dernière arriva avec toute une légende qui  rassembla tous les immigrés.\n\nL’histoire de cette légende se résulte dans l’exode de la confédération Ashanti dirigée par la princesse Pokou. Aidée par des guerriers fidèles reconnaissant son droit à la royauté, elle quitta Koumassi (Ghana)  avec ses serviteurs et son peuple. Sous sa conduite, ils marchèrent des jours et des nuits, fuyant aussi loin que possible pour échapper à l’armée lancée à leurs trousses.\n\nIls arrivèrent très épuisés au bord du fleuve Comoé. Vu la pression qui s’imposait, il fallait trouver un moyen pour traverser le fleuve. C’est ainsi qu’après avoir consulté  le devin, qu’ils comprirent qu’il fallait faire un sacrifice pour qu’une traversée soit possible.&#x20;\n\nA ce sujet, chacun donna tous ce qu’il avait de plus précieux, mais toute fois refusé par le sorcier qui pointa du doit l’unique fils de Pokou, dont sa naissance fut aussi un mystère. Pokou serra l’enfant contre son cœur, mais en plus de sa statut de mère, elle est aussi la princesse en qui tous avait foi. Elle avança près de la rive du fleuve qui mugissait, leva l’enfant et le lança dans l’eau.&#x20;\n\nAussitôt des hippopotames en grand nombre, montèrent en surface et les uns après les autres, se placèrent pour former un pont. Les fugitifs, sur les dos de ces animaux, marchèrent jusqu'à l’autre rive. Ainsi ils furent sauvés.\n\nLa princesse passa la dernière et trouva tout le peuple prosterné, qui lui rendait des actions de grâce. Elle ne put dire seulement le mot  « BA-OULI » qui veut dire « l’enfant est mort ».\n\nGrâce à leur bonne organisation,  leur union et soumission, leur grand nombre et leur volonté de conquérir des territoires pour la formation d’un royaume d’où Pokou serrait la reine,  les  Assabou dominèrent  les Alladjra qui n’en avaient jamais pensé auparavant. Ainsi, pour garder en mémoire ce triste souvenir, la reine attribua le nom « BAOULE » au royaume qui fut créé et des guerres de conquêtes eu lieu dans tous les quatre coins dans le but d’élargir les limites.&#x20;\n\nEn  1760, ABLA POKOU Mourut et Walèbo changea de nom pour devenir Sakassou (l’actuel). Ce changement serait dû aux nombreuses répétitions du mot en baoulé « Saka » qui désigne le corps défunt d’où est venu le nom « SAKASSOU » (lieu indiquant l’emplacement du corps défunt)."}, {"id": "chapitre-2", "title": "GBLO  ET  SATIKLAN", "body": "Vers 1765, après le décès de la Reine Pokou, des Alladjra partirent de la région de Sakassou et donnèrent naissance aux  **Gblo** dans les Sous-préfecture de Diabo et Languibonou et les **Satiklan** localisés dans la Préfecture de Botro.\n\nEn plus de la dictature de la nouvelle reine, la cause de cette émigration se repose sur une mésentente des  deux peuples (Alladjra et Assabou).\n\nIl faut rappeler que ces deux peuples vivaient en parfaite ammonie jusqu’au jour où une tragédie s’est abattue sur une jeune famille Assabou, d’où la source de cette exode.\n\nEn effet, l’homme, de la tribu Assabou à laquelle appartient la reine Pokou, contracta un mariage avec une fille de la tribu  Alladjra. Ayant prise une grossesse, elle succomba  à l’accouchement. Suite à ce décès, la tribu Assabou, de Walèbo, fut contrainte  à payer comme dédommage  un  Atiyéclé (surnom donné à la panthère dans l’ancien temps), et celle-ci doit être livrée vivante.\n\nAlors, les guerriers Assabou de Walèbo se lancèrent activement à la recherche de l’animal agréé. Après plusieurs tentatives avec de nombreux morts, ils réussirent à capturer une panthère, qu’ils la rendirent aux Alladjra en guise de compensation. Ainsi la paix fut restaurée entre les deux peuples.\n\nLes années passèrent. Ils vivaient dans la symbiose jusqu’au jour où un autre drame survint. Au cours d’une partie de chasse, la sagaie d’un homme de la descendance Alladjra atteignit mortellement un jeune homme  Assabou. En représailles de leur évènement passé, ils exigèrent à leur tour, à titre de dommage, un éléphanteau vivant.\n\n Ainsi, pour le retour de la paix,  le peuple Alladjra prit le risque de se lancer à la recherche de l’animal malgré l’ampleur du danger auquel il s’expose. Exténuer après plusieurs échecs suivis de pertes des leurs,  sans pouvoir capturer un éléphanteau, et vu que l’échéance touchait à sa fin, sans attirer l’attention du monde et même du voisin de même tribu, certains Alladjra quittèrent discrètement la région pour s’installé dans celle de Languibonou. Ainsi, la région de **Languibonou fut le tout premier état Gblo**."}, {"id": "chapitre-3", "title": "LA DENOMINATION « GBLO »", "body": "Le mot « GBLO » serait la déformation du mot « KPLO » qui signifie « Peau » en Français.\n\nPour s’acquitter de leur dette,  les guerriers Alladjra ont consacré tous  leur temps à la recherche de l’animal agréé. Ils dormirent à la belle étoile  malgré les pluies, la fraicheur et les piqûres d’insectes auxquelles ils étaient victimes. Vu le long temps pris par les Alladjra à la recherches de cette bête, les Assabou  s’attendaient à les voir dépouiller de leur peau, en s’imaginant des maladies corporels.  Mais ils furent surpris de voir le corps de ces derniers saints et en bonne état ; parfaitement le contraire. Etonnés, ils inventèrent un  surnom et l’attribuèrent  aux  Alladjra. Le « KPLO » en baoulé  qui veut dire « Peau » en Français fut adopté à l’image de l’efficacité de  des peaux d’animaux utilisées pour les tambours, les tams-tams, les amulettes et autres. Ainsi ce surnom « KPLO » fut utilisé par les Assabou pour se moquer des guerriers  Alladjra. A ce sujet, d’autres sources rapportent que c’est parce que les Alladjra passaient leurs nuits sur des peaux d’animaux durant toute la période de  recherche de l’animal agréé.\n\nL’échéance courrait à sa fin et vu la dictature de la nouvelle reine des Baoulés qui était sans miséricorde, certains Alladjra décidèrent de quitter discrètement la région de Walèbo pour éviter une guerre entre les deux peuples. Alors, ils effectuèrent des parties de chasse dans le même cadre, sans plus jamais faire le retour à Walèbo.\n\nSuite à leur disparition et après une longue attente, les Assabou de Walèbo réalisèrent qu’un exode clandestin venait d’être effectué."}, {"id": "chapitre-4", "title": "LA  CONQUETE  DU  TERRITOIRE DE  DIABO", "body": "Après la chute du royaume baoulé, vers 1775, Adjokou Amian, Mian Akra  et Yao Flédjé, trois guerriers du clan Alladjra habitant la région de Languibonou, précisément le village de Gbéhéké ; hommes de situations complexes, puissamment impliqués dans les pratiques mystiques d’où la source de leur force et de leur célébrité dans les guerres de conquête des territoires conduites par la reine Pokou, s’engagèrent à leur propre compte pour la conquête du territoire aujourd’hui connu du nom de Diabo. Ces guerriers sont les fondateurs de Bouakro qui est dirigé aujourd’hui par KOUAKOU  AMANI  DENI.\n\n\n\n**Adjokou Amian était le frère aîné de Yao Flédjé, portant le nom de leur grand-père paternel.  Il avait participé à la conquête du territoire de Diabo et vint habiter avec Mian akra et Yao Flédjé quelques années après la fondation de leur campement Akrakro.**\n\n**Mian Akra était le chef d’expédition, le fondateur d’Akrakro qui est le tout premier village de Diabo. Défenseur de ce territoire, li fit respecter les frontières aujourd’hui reconnues de tous.**\n\n**Yao Flédjé, neuve de Mian Akra, était le fil de Mian Yao, frère aîné  de Mian Akra. Son père ne vécut pas à Akrakro, il demeura à Gbéhéké.**\n\n\n\nL’histoire remonte plus ou moins à la date sur-indiquée d’où Mian Akra, chasseur originaire de Gbéhéké, par des parties de chasse, explorait les alentours lointains de son village. Il était quelques fois  accompagné par son neveu Yao Flédjé.&#x20;\n\nAu cours de cette exploration, ils rencontrèrent des campements Gouro et Tagbanan dans certains endroits ; une minorité de personne sans défenses.  Mian Akra fut attiré par ce vaste territoire avec  une savane arborée, des sections de forêts claires favorables à l’agriculture et qui grouillait d’animaux.&#x20;\n\nIls décidèrent de cultiver ces terres, mais avant, conquérir le territoire déjà embrassé qui est aujourd’hui connue du nom de Diabo.&#x20;\n\nLa loi du plus fort étant toujours la meilleure, ainsi ils engagèrent avec le soutien d’Adjokou  Amian la conquête des territoires du Gblo-Nord, de l’Ouest centré et de l’Est. A trois, ils chassèrent tous les Gouro et les Tagbanan qui vivaient dans le secteur et établissent ces frontières comme suite :\n\n-       **Au Nord** : par la rivière nommé N’gbê, le village Tiéoulékro serait situé sur la frontière ayant une partie dans l’état de Katiola.\n\n-       **A l’Ouest** **centré** : avec les Satiklan de Botro, les villages de Diabo ici-cités se seraient installés sur la frontière, Groh, Kahabo, Koffikro, Bly yaokro, Assièkro, Oussoukonankro, Kouassi Oussoukro (vers Katiola)\n\n-       **A l’Est** : avec les Faafouët de Bouaké, Partant de la montagne Lèmèlè (Télébo) vers le Nord-Ouest jusqu’à ADRAO (Alécoin) et  les villages de Diabo ici-cités se seraient installés sur la frontière, Langaman, Konan Yaokro.&#x20;\n\n-       **Au sud&#xA0;**: avec le village Méssoukro (un village GBLO)"}, {"id": "chapitre-5", "title": "« AKRAKRO » LE  PREMIER  VILLAGE  DE  DIABO&#x20;", "body": "Vers 1778 et après avoir conquérir la zone, ils fondèrent le premier campement de cette zone du nom de **Akrakro**. Sa situation serait après Kouassi-Golikro ancien village, derrière une rivière nommée ″ N’zué bakan ″.&#x20;\n\nL’un de leur frère aîné, Mian Koffi (*fondateur de Kouassi Golikro*) de mère différente à Mian Akra (*fondateur de Bouakro*), venait souvent leur rendre visite et retournait avec des vivres auprès de la grande famille à Gbéhéké. Ses visites sont devenues fréquentes jusqu’au point où il décida de venir habiter avec eux. Ce dernier n’a jamais été un guerrier.\n\nAprès être installé, vu qu’il était leur aîné à tous,  il fut choisi pour diriger le village Akrakro. L’honorable  s’impliqua dans le commerce d’esclaves. Toutefois, il n’allait pas chasser lui-même, mais  achetait selon ces moyens ceux qui lui étaient proposés. Certains étaient revendus et d’autres étaient destinés pour des travaux dans ses champs.\n\nLeur vénérable maître, Mian Koffi eu de la compassion pour certains au point où il les mariât et ces derniers représentent aujourd’hui plus de 50 % de la population de Kouassi Golikro.\n\nAvec la croissance de la population, partant des esclaves aux familles natifs et des allogènes, Akrakro eu quelques changements dans les comportements et dans l’application des règles de vie instituées depuis lors par les guerriers fondateurs, ce qui avait des répercutions sur leur destin et celui des populations."}, {"id": "chapitre-6", "title": "LA  DECOUVERTE  D’UN  HAMEAU GOURO  VERS  L’OUEST", "body": "Vers 1785, Mian Akra, effectuant une partie de chasse, découvre un hameau habité par un Gouro sur son territoire vers l’ouest. Il fit la connaissance de ce dernier qui lui explique que pendant leur raide, il a eu à se dissimuler afin d’y rester. Ainsi le Gouro le supplia de le laisser habiter le secteur. Sa demande lui fut accordée et après quelques année de courtoisie, Mian Akra lui confia la charge **de veiller sur l’Ouest de son territoire** et lui cédât une portion de terre dont sa limite partit du derrière le Lycée Municipal de Diabo à la forêt ALOUBOUE N’ZUEBOTTI (à l’Est d’Adiekro) jusqu’au village de Sélakro.\n\nAinsi, partant de Groh actuel vers le Nord-Est, les villages de Sinzèkro, N’guessan kouamékro, N’gattakro et Adiekro  **seraient installés sur le territoire de ce gardien de l’Ouest.**"}, {"id": "chapitre-7", "title": "LE  VILLAGE  DE  BOUAKRO&#x20;", "body": "Vers la fin de l’année 1796, les guerriers se retirèrent pour habiter un nouveau campement vers l’Est. Ce site qui va devenir Bouakro.\n\nLa cause : les pratiques mystiques qui  leur exigeaient ainsi qu’à leurs familles et à tous les habitants, des règles et comportements à suivre afin de conserver leur force qui servait de bouclier pour le village contre toutes attaques, étaient bafouées par la majorité des habitants et surtout, ceux sous l’influence de Mian Koffi.\n\n**Il faut noter qu’en ces temps, les campements faibles subissaient des attaques et leurs occupants étaient capturés et vendus comme esclaves. Alors, ces pratiques occultes jouaient un grand rôle non négligeable dans le déroulement des guerres dans le passé.&#x20;**\n\nVu ces circonstances, Mian Akra, Yao Flédjé et Adjokou Amian se retirèrent avec leur progéniture  à environ 2 kilomètres vers l’Est. Là ils fondèrent **leur nouveau campement qui est devenu Bouakro** dépendant d’Akrakro qui est resté sous l’autorité de Mian Koffi. Cette dépendance prit fin dans le cours des années qui ont suivie 1893 d’où la Côte d’Ivoire fut reconnue colonie française.&#x20;\n\nAprès le retrait de la descendance de Mian Akra vers l’Est, celle de Mian Koffi quitte l’après rivière et vient s’installer à une centaine de mètre avant celle-ci nommé « n’zué bakan ».\n\nVers 1797, Mian Akra reçu un homme du nom de Koffi N’dou  venu de Languibonou qui lui sollicita une portion de terre et l’obtient. Mian Akra lui cédât une portion sur le coté Est et lui **confia la charge de veiller sur l’Est de son territoire**. Le campement de ce **gardien de l’Est**, est devenu ce N’doumoukro actuel.&#x20;"}, {"id": "chapitre-8", "title": "LA DENOMINATION « DIABO »", "body": "Le nom en français « DIABO » fut la transformation du mot en baoulé « DJAHA BO » qui signifie **DJAHA** = rougeâtre et **BO** = forêt. Ainsi se serait « LA FORET DU ROUGEATRE »\n\nL’histoire de sa dénomination remonte à l’an 1800.\n\nUn jour, Koffi N’doum trouva Yao Flédjé qui extrait du vin de raphia dans le bas-fond où se situe aujourd’hui l’abattoir de la ville. Il décida de lui prêtre son fusil pour que ce dernier lui tue quelques gibiers. Mais Yao Flédjé lui suggéra de lui laisser le sien puisse qu’il en dispose, cependant qu’il allait accomplir son vœux.\n\nKoffi N’doum insista et réussit à le persuader d’accepter son fusil. Yao Flédjé effectuait des parties de chasse jusqu’au jour où il tua un éléphant rougeâtre dans le secteur où se situe la grande école Diabo I & 2 aujourd’hui.&#x20;\n\nQuelques années après, deux autres hommes du nom d’Akpatou Kouakou et Akpatou Koko venant de Kpoukabo, obtiennent à leur tour une portion de terre vers le Nord dont « la forêt du rougeâtre » (DJAHABO) en faisait partie. Ils reçurent **la charge de veiller sur le Nord**. C’est ainsi qu’Ils fondèrent Ahounianou (actuel) et N’dènou (actuel), qui sont aujourd’hui des quartiers de Diabo. Ainsi, progressivement, tous les premiers arrivés recevaient à leur tour des étrangers et les installaient.&#x20;\n\nPlus vite Djahabo grandissait, et en fut le plus gros village dans le territoire conquis par Mian Akra. Il devient très hâtivement le chef-lieu de la région et regorgeait tous les grands échanges : **commerciaux et politique coloniale.**&#x20;\n\n1893, la Côte d’Ivoire étant reconnue comme une colonie française, les dirigeants colons décidèrent un recensement général des villages et des populations. C’est ainsi que « DJAHABO » fut transcrit « DIABO » par le colon délégué.\n\nQuelques années après, Yao Flédjé fut surprit de constater la perte de contrôle du territoire Nord qui fut envahi à nouveau par les Tagbanan de la région de Katiola. En 1899, après l’arrestation de Samory Touré, une reconquête de ce territoire fut activée et avec le soutien des sujets des allogènes, ils chassèrent tous les Tagbanan de cette région.\n\nA ce jour, cette frontière séparant les deux peuples (Tagbanan et Gblo) ou Katiola à Diabo, serait encore sujet de conflit. L’implication des autorités attendues, n’a jamais vue le jour ou inefficace.\n\n\n\nPar le décret n° 61-16 du 03 Janvier 1961 déterminant le nombre et les limites des sous-préfectures, celle de Diabo issue de l’organisation du Département du centre, a été créé. Elle  est aujourd’hui établit sur une superficie de 315 km2 et limitée :\n\n-       Au nord, par le département de Katiola&#x20;\n\n-       Au Sud, par la sous-préfecture de Languibonou\n\n-       A L’Est, par le département de Bouaké et\n\n-       A l’ouest, par le département de Botro"}]};
const historyText=text=>String(text).replace(/&#x20;/gi,' ').replace(/&#xA0;/gi,'\u00a0');
const historyInline=text=>esc(historyText(text)).replace(/\*\*([^*\n]+)\*\*/g,'<strong>$1</strong>').replace(/\*([^*\n]+)\*/g,'<em>$1</em>');
const historyMarkdown=text=>{
 const lines=String(text).replace(/\r\n?/g,'\n').split('\n'),out=[];
 const cells=line=>line.trim().replace(/^\||\|$/g,'').split('|').map(x=>x.trim());
 const tableStart=i=>lines[i]?.trim().startsWith('|')&&lines[i+1]?.trim().startsWith('|')&&cells(lines[i+1]).every(x=>/^:?-{3,}:?$/.test(x));
 const block=i=>/^#{2,}\s|^[-*]\s/.test(lines[i]?.trim()||'')||tableStart(i);
 for(let i=0;i<lines.length;){
  const line=lines[i].trim();
  if(!line){i++;continue}
  if(/^#{2,}\s/.test(line)){out.push('<h3>'+historyInline(line.replace(/^#+\s+/,''))+'</h3>');i++;continue}
  if(tableStart(i)){
   const headers=cells(line),rows=[];i+=2;
   while(i<lines.length&&lines[i].trim().startsWith('|')){rows.push(cells(lines[i]));i++}
   out.push('<div class="history-table" role="region" aria-label="'+esc(headers.join(' — '))+'" tabindex="0"><table><thead><tr>'+headers.map(x=>'<th scope="col">'+historyInline(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+headers.map((_,j)=>j===0?'<th scope="row">'+historyInline(row[j]||'')+'</th>':'<td>'+historyInline(row[j]||'')+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>');continue;
  }
  if(/^[-*]\s/.test(line)){
   const items=[];while(i<lines.length&&/^[-*]\s/.test(lines[i].trim())){items.push('<li>'+historyInline(lines[i].trim().slice(2))+'</li>');i++}
   out.push('<ul>'+items.join('')+'</ul>');continue;
  }
  const paragraph=[line];i++;
  while(i<lines.length&&lines[i].trim()&&!block(i)){paragraph.push(lines[i].trim());i++}
  out.push('<p>'+historyInline(paragraph.join(' '))+'</p>');
 }
 return out.join('');
};
const historyArticle=data=>{
 const sections=data.sections;
 const toc='<nav class="history-toc" aria-label="Sommaire de l’histoire"><h2>Sommaire</h2><ul>'+sections.map(c=>'<li><a href="#'+esc(c.id)+'">'+historyInline(c.title)+'</a></li>').join('')+'</ul></nav>';
 return '<article class="history-article" aria-labelledby="history-title"><header class="history-hero"><p class="eyebrow">Patrimoine et mémoire</p><h1 id="history-title">'+esc(data.title)+'</h1>'+(data.subtitle?'<p class="history-subtitle">'+esc(data.subtitle)+'</p>':'')+'</header><div class="history-layout">'+toc+'<div class="history-chapters">'+sections.map(c=>'<section class="history-chapter" id="'+esc(c.id)+'"><h2>'+historyInline(c.title)+'</h2>'+historyMarkdown(c.body)+'</section>').join('')+'<a class="history-top" href="#history-title">↑ Revenir au sommaire</a></div></div></article>';
};
const historyEditor=(s,data,revision,saved=false)=>{
 const sections=data.sections.map((c,i)=>'<details class="history-editor-section"'+(i===0?' open':'')+'><summary><span>'+String(i+1).padStart(2,'0')+'</span>'+historyInline(c.title)+'</summary><div class="history-editor-fields">'+field('Titre de la rubrique','section_title_'+i,c.title,'text',true)+'<label for="history-body-'+i+'">Contenu</label><div class="history-editor-toolbar" role="group" aria-label="Mise en forme"><button type="button" class="secondary" data-history-format="bold">Gras</button><button type="button" class="secondary" data-history-format="heading">Sous-titre</button><button type="button" class="secondary" data-history-format="list">Liste</button></div><textarea id="history-body-'+i+'" name="section_body_'+i+'" rows="13" maxlength="50000" required>'+esc(c.body)+'</textarea></div></details>').join('');
 return head('Modifier l’histoire de Diabo',btn('/admin/histoire','← Retour à Histoire')+btn('/histoire','Voir la page publique'))+(saved?'<div class="record-success" role="status">L’article a été enregistré et publié.</div>':'')+'<div class="history-editor"><form method="post" action="/admin/histoire/article"><input type="hidden" name="csrf" value="'+esc(s.csrf)+'"><input type="hidden" name="revision" value="'+esc(revision)+'"><section class="card history-editor-identification"><h2>Identification de l’article</h2>'+field('Titre principal','article_title',data.title,'text',true)+field('Sous-titre','article_subtitle',data.subtitle)+'<p class="muted">Ouvrez les rubriques pour modifier leur titre et leur texte. Les sous-titres, listes et tableaux existants sont conservés. Les boutons de mise en forme ajoutent la syntaxe correspondante.</p></section>'+sections+'<div class="history-editor-actions"><span class="muted">L’enregistrement publie les modifications sur le site.</span><button type="submit">Enregistrer et publier</button></div></form></div>';
};
function publicHeader(session=null,current='/'){
 const home=current==='/'?'':link('/','Accueil','nav-home');
 // A tracking page is separate from the form, so retain the return link there.
 const censusButton=current==='/recensement'?'':link('/recensement','Recensement','nav-census');
 const navigationLink=(url,label,cls='')=>(current===url||current.startsWith(url+'/'))?'':link(url,label,cls);
 const publicLinks=session?navigationLink('/vue-village','Vue du village')+navigationLink('/histoire','Histoire')+navigationLink('/evenements','Événements')+navigationLink('/projets','Développement')+navigationLink('/courriers','Communiqués'):navigationLink('/histoire','Histoire de Diabo','nav-public-link')+navigationLink('/evenements','Nouvelles du village','nav-public-link');
 const account=session?link('/'+session.role+'/dashboard','Mon espace','nav-login')+form(session,'/logout','','Se déconnecter'):current==='/'?'<a href="/?connexion=population" class="nav-login login-open" data-login-open aria-haspopup="dialog" aria-controls="login-dialog">Connexion</a>':'';
 return '<header class="public-head"><a href="/" class="public-brand">'+brand+'</a><nav aria-label="Navigation publique">'+home+(session?censusButton+publicLinks:publicLinks+censusButton)+account+'</nav></header>';
}
const chiefMessageKey='bk:public:chief-message';
const chiefMessageDefault=`Chères filles, chers fils de Bouakro et de Diabo, chers amis,

Je vous souhaite la bienvenue sur BOUAKRO DIGITAL, un espace de rapprochement, de mémoire et de développement au service de notre communauté. Notre devoir est de préserver l’héritage de nos ancêtres, de renforcer les liens entre les familles et de transmettre aux générations futures les valeurs de respect, de solidarité et de paix.

J’invite chacun, où qu’il se trouve, à prendre une part active à la vie de notre village et à contribuer, selon ses possibilités, à son épanouissement.

Ensemble, dans l’unité et le dialogue, construisons un avenir digne et prospère pour Bouakro et Diabo.`;
function chiefMessageContent(message='',isAdmin=false){
 const text=message||chiefMessageDefault;
 const paragraphs=text.split(/\r?\n[\t ]*\r?\n/).filter(x=>x.trim()).map(x=>'<p>'+esc(x.trim()).replace(/\r?\n/g,'<br>')+'</p>').join('');
 return '<div class="chief-message-body"><h2 id="chief-message-title">Mot du chef du village</h2><div class="chief-message-rule" aria-hidden="true"></div>'+'<div class="chief-message-text">'+paragraphs+'</div>'+(isAdmin?'<div class="actions">'+btn('/admin/parametres/mot-chef','Modifier le mot du chef')+'</div>':'')+'</div>';
}
function chiefMessageSection(message='',isAdmin=false){
 return '<section class="chief-message-section" aria-labelledby="chief-message-title"><div class="chief-message-portrait"><img src="/chef-tenue-traditionnelle.jpg" alt="KOUAKOU AMANI DENIS, chef du village de Bouakro" width="570" height="867" loading="lazy"><div class="chief-message-caption"><strong>KOUAKOU AMANI DENIS</strong><span class="chief-land-title">Chef de terre de Diabo</span><span>Chef du village de Bouakro</span></div></div>'+chiefMessageContent(message,isAdmin)+'</section>';
}
function institutionalHero(description,chiefMessage='',isAdmin=false){
 return '<div class="landing landing-institutional"><section class="hero" aria-labelledby="welcome-title"><div class="hero-content"><p class="eyebrow">PORTAIL INSTITUTIONNEL DU VILLAGE DE BOUAKRO</p><span class="hero-rule"></span><h1 id="welcome-title">Bienvenue à <strong>Bouakro.</strong></h1><p class="hero-tagline">Notre village, notre histoire, notre avenir.</p></div><figure class="chief-portrait"><div class="chief-image"><img src="/chef-bouakro-transparent.png" alt="Portrait officiel de KOUAKOU AMANI DENIS, chef du village de Bouakro" width="1147" height="1371"></div><figcaption><strong>KOUAKOU AMANI DENIS</strong><span class="chief-land-title">Chef de terre de Diabo</span><span>Chef du village de Bouakro</span></figcaption></figure><section class="hero-chief-message" aria-labelledby="chief-message-title">'+chiefMessageContent(chiefMessage,isAdmin)+'</section></section></div>';
}
const institutionalFooter='<footer class="home-footer"><div class="footer-identity">'+brand+'</div><div class="footer-location"><p>Portail du village de Bouakro</p><p>Commune de Diabo, Côte d’Ivoire</p></div><small>© BOUAKRO DIGITAL</small></footer>';
function serviceTiles(items){
 return '<div class="services-grid portal-service-grid">'+items.map(([href,label,description])=>'<a class="service-card portal-service-card" href="'+esc(href)+'"><h3>'+esc(label)+'</h3><p>'+esc(description)+'</p><span class="service-link">Consulter <span aria-hidden="true">→</span></span></a>').join('')+'</div>';
}
function villageShortcuts(admin){
 return [
 ['/vue-village','Vue du village','Consulter les informations générales sur le village.'],
 ['/histoire','Histoire et traditions','Découvrir notre patrimoine, notre mémoire et nos traditions.'],
 [admin?'/admin/evenements':'/population/evenements','Événements','Retrouver les activités et les rencontres communautaires.'],
 [admin?'/admin/projets':'/population/projets','Projets de développement','Suivre les initiatives et les projets du village.'],
 [admin?'/admin/courriers':'/population/courriers','Communiqués','Consulter les communications de la chefferie.'],
 ['/recensement','Recensement','Accéder au formulaire de recensement et au suivi des dossiers.'],
 [admin?'/admin/solidarite':'/population/assistance','Solidarité et assistance','Accéder aux services d’assistance communautaire.']
 ];
}
function connectedHome(session){
 const base='/'+session.role,admin=session.role==='admin';
 const shortcuts=villageShortcuts(admin);
 const identity=admin?'Super Administrateur':esc(session.name||'Membre');
 return shell(session,'Accueil','<section class="connected-home-services" aria-labelledby="connected-services-title"><div class="portal-section-heading"><div><p class="portal-kicker">Espace '+(admin?'administratif':'membre')+'</p><h2 id="connected-services-title">Bienvenue, '+identity+'</h2></div>'+btn(base+'/dashboard','Mon tableau de bord')+'</div><h3 class="portal-group-title">Services et informations du village</h3>'+serviceTiles(shortcuts)+'</section>','/');
}
function populationDashboard(s){
 const subscribed=active(s);
 const identity='<div class="member-dashboard-identity"><p class="portal-kicker">Espace personnel</p><h1>Bienvenue, '+esc(s.name||'Membre')+'</h1><p class="member-dashboard-ref">Matricule : <strong>'+esc(ref(s.member_id))+'</strong></p>'+btn('/population/profil','Consulter ma fiche')+'</div>';
 const subscription='<section class="member-subscription"><h2>Votre abonnement</h2><span class="subscription-status '+(subscribed?'is-active':'is-inactive')+'">'+(subscribed?'Abonnement actif':'Aucun abonnement actif')+'</span>'+(subscribed?'<p>Valable jusqu’au <strong>'+esc(s.expiry)+'</strong></p>':'<p>Consultez les offres pour accéder aux fonctionnalités réservées aux abonnés.</p>')+btn('/population/abonnement','Gérer mon abonnement')+'</section>';
 const personal=[
 ['/population/profil','Ma fiche individuelle','Consulter votre identité et votre fiche au registre villageois.'],
 ['/population/mes-informations','Mes informations','Consulter ou actualiser les informations autorisées.'],
 ['/population/descendants','Ma famille','Consulter les descendants et les liens familiaux autorisés.'],
 ['/population/propositions','Propositions familiales','Soumettre et suivre vos propositions concernant la famille.']
 ];
 const services=[
 ['/population/cotisations','Participer aux activités','Consulter les cotisations communautaires.'],
 ['/population/paiements','Mes paiements','Retrouver vos paiements et leur statut.'],
 ['/population/demandes','Mes demandes','Consulter et suivre vos démarches administratives.'],
 ['/population/assistance','Assistance communautaire','Accéder aux demandes d’assistance.'],
 ['/population/evenements','Événements','Retrouver les activités du village.'],
 ['/population/projets','Projets de développement','Consulter les projets et les consultations ouvertes.'],
 ['/population/courriers','Communiqués','Consulter les publications de la chefferie.']
 ];
 return '<div class="member-dashboard"><header class="member-dashboard-header">'+identity+subscription+'</header><section class="portal-dashboard-section" aria-labelledby="member-personal-title"><h2 id="member-personal-title">Mon dossier et ma famille</h2>'+serviceTiles(personal)+'</section><section class="portal-dashboard-section" aria-labelledby="member-services-title"><h2 id="member-services-title">Services et vie communautaire</h2>'+serviceTiles(services)+'</section></div>';
}
const safeReturn=v=>/^\/population\/(?:projets\/[0-9]+|evenements\/[0-9]+|assistance)$/.test(v||'')?v:'';
function loginPanel(admin,loginCsrf,mfaEnabled,enteredIdentifier='',returnTo=''){
 return '<form method="post" action="/login"><input type="hidden" name="login_csrf" value="'+esc(loginCsrf)+'"><input type="hidden" name="return_to" value="'+esc(returnTo)+'"><input type="hidden" name="mode" value="'+(admin?'admin':'population')+'">'+(admin?'<label for="admin-email">Adresse électronique<input id="admin-email" name="email" type="email" autocomplete="username" required></label><div class="password-field"><label for="admin-password">Mot de passe</label><div class="password-wrap"><input id="admin-password" name="password" type="password" autocomplete="current-password" required><button type="button" class="password-toggle" data-password-toggle="admin-password" aria-pressed="false">Afficher</button></div></div>'+(mfaEnabled?'<label for="admin-otp">Code de double authentification<input id="admin-otp" name="otp" type="text" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6" required placeholder="6 chiffres"></label><p class="mfa-note">Saisissez le code temporaire de votre application d’authentification.</p>':'')+'<div class="login-options"><label class="remember"><input type="checkbox" class="check" name="remember" value="1"> Se souvenir de moi</label>'+link('/recuperation-admin','Mot de passe oublié ?')+'</div>':'<label for="family-head">Nom et prénoms du chef de famille ou matricule du membre<input id="family-head" name="head" type="text" value="'+esc(enteredIdentifier)+'" autocomplete="username" placeholder="Chef de famille ou BK-M-…" required></label><div class="password-field"><label for="member-code">Code d’identification unique et confidentiel du membre</label><div class="password-wrap"><input id="member-code" name="code" type="password" autocomplete="current-password" placeholder="Ex. 458BK2600" autocapitalize="characters" spellcheck="false" required><button type="button" class="password-toggle" data-password-toggle="member-code" aria-pressed="false">Afficher</button></div></div><p class="member-login-hint">Le matricule est l’identifiant de votre fiche, pas votre code secret. Vous pouvez l’utiliser à la place du nom du chef de famille.</p>')+'<button class="login-submit">'+(admin?'Se connecter':'Accéder à mon espace')+' <span aria-hidden="true">→</span></button></form><div class="login-help">'+(admin?'<strong>Connexion réservée à la gestion administrative.</strong>':'<p>'+link('/recuperation-code','Code d’identification oublié ?','recovery-link')+'</p><p>Seuls les membres enregistrés par la chefferie peuvent accéder à leur espace.</p>')+'</div>';
}
function landing(admin,loginCsrf,description,mfaEnabled,feedback='',enteredIdentifier='',returnTo='',openLogin=false,chiefMessage=''){
 const loginURL=mode=>'/?'+new URLSearchParams({connexion:mode,...(returnTo?{retour:returnTo}:{})});
 const modalOpen=Boolean(openLogin||admin||feedback||returnTo);
 const tab=(isAdmin,label)=>'<a href="'+esc(loginURL(isAdmin?'admin':'population'))+'" id="login-tab-'+(isAdmin?'admin':'population')+'" role="tab" aria-controls="login-panel-'+(isAdmin?'admin':'population')+'" aria-selected="'+String(isAdmin===admin)+'" tabindex="'+(isAdmin===admin?'0':'-1')+'" class="'+(isAdmin===admin?'active':'')+'" data-login-tab="'+(isAdmin?'admin':'population')+'">'+label+'</a>';
 const panel=isAdmin=>'<div id="login-panel-'+(isAdmin?'admin':'population')+'" role="tabpanel" aria-labelledby="login-tab-'+(isAdmin?'admin':'population')+'"'+(isAdmin!==admin?' hidden':'')+'>'+loginPanel(isAdmin,loginCsrf,mfaEnabled,isAdmin?'':enteredIdentifier,returnTo)+'</div>';
 const loginDialog='<dialog id="login-dialog" class="login-dialog" aria-labelledby="login-title"'+(modalOpen?' open data-login-auto':'')+'><section class="login"><a href="/" class="login-close" data-login-close aria-label="Fermer la fenêtre de connexion">×</a><header class="login-heading"><div class="login-emblem">'+seal+'</div><h2 id="login-title">Connexion</h2><p class="muted">Sélectionnez votre espace sécurisé.</p></header><div class="tabs" role="tablist" aria-label="Types de compte">'+tab(false,'Population')+tab(true,'Super Administrateur')+'</div>'+(feedback?'<div class="alert error login-error" role="alert"><strong>'+esc(feedback)+'</strong>'+(admin?'':'<p>Vérifiez votre identifiant (chef de famille ou matricule BK-M-…) et votre code confidentiel.</p>')+'</div>':'')+panel(false)+panel(true)+'</section></dialog>';
 return publicHeader()+
 '<main class="home-page"><div class="welcome-band"><span><i class="flag" aria-hidden="true"></i> RÉPUBLIQUE DE CÔTE D’IVOIRE</span><span>Région du Gbêkê · Commune de Diabo</span></div>'+
 institutionalHero(description,chiefMessage)+'</main>'+loginDialog+institutionalFooter;
}
function age(b,d){const start=new Date(b),end=d?new Date(d):new Date();if(isNaN(start)||isNaN(end)||end<start)return 'Non renseigné';let a=end.getUTCFullYear()-start.getUTCFullYear();if(end.toISOString().slice(5,10)<start.toISOString().slice(5,10))a--;return a+' ans'}
const memberFields=[['Nom et prénoms','name'],['Sexe','sex'],['Date de naissance','birth','date'],['Lieu de naissance','birthplace'],['Résidence actuelle','residence'],['Téléphone','phone'],['Email','email','email'],['Profession','profession'],['Niveau d’études','education'],['Situation matrimoniale','marital'],['Nationalité','nationality'],['Ménage','household'],['Date de décès','death','date'],['Lieu d’inhumation','burial'],['Biographie / description','biography','textarea']];
const extendedFields=[['Village d’origine','origine'],['Adresse','adresse'],['Acte de naissance (référence)','acte'],['CNI (référence)','cni'],['Génération','generation'],['Rang de naissance','rang'],['Enfance','enfance'],['Parcours scolaire','scolarite'],['Parcours professionnel','carriere'],['Activités','activites'],['Traits de caractère','caractere'],['Réalisations','realisations'],['Contribution à la famille / communauté','contribution'],['Distinctions','distinctions'],['Témoignages','temoignages'],['Souvenirs','souvenirs']];
// Public census: only declarations reviewed by the administration become official.
const censusYesNo=['Oui','Non','Ne sait pas','Préfère ne pas répondre'];
const censusNeeds=['Accès à l’eau potable','Accès à l’électricité','Accès aux soins de santé','Éducation et formation','Emploi','Financement d’activités économiques','Logement','Sécurité','Aménagement des routes','Assainissement','Assistance sociale'];
const censusFarmLand=['Un terrain agricole de 5 hectares non cultivé','Une parcelle en jachère','Une terre agricole héritée des parents','Une parcelle mise à la disposition d’un autre cultivateur','Aucune'];
const censusFarm=['Une plantation de cacao','Une plantation d’anacarde','Une exploitation de manioc','Une ferme avicole','Une exploitation maraîchère','Une ferme d’élevage bovin','Aucune'];
const censusFileLabels={portrait:'Portrait',identity_front:'Pièce d’identité - recto',identity_back:'Pièce d’identité - verso',birth_certificate:'Acte de naissance',cmu_front:'Carte CMU - recto',cmu_back:'Carte CMU - verso'};
const censusDefaults={nationality:'IVOIRIENNE',origin_country:'COTE D’IVOIRE',origine:'BOUAKRO'};
const censusLegacyGroups=[
 ['Identité de la personne',[
  ['surname','Nom de famille','text',true],['given_names','Prénoms','text',true],['maiden_name','Nom de jeune fille (si applicable)'],['sex','Sexe',['Masculin','Féminin','Non précisé'],true],['birth','Date de naissance','date'],['estimated_age','Âge (si date de naissance inconnue)','number'],['birthplace','Lieu de naissance'],['nationality','Nationalité'],['origin_country','Pays d’origine'],['origin_region','Région d’origine'],['origine','Village d’origine'],['phone','Numéro de téléphone principal','tel'],['phone_secondary','Numéro de téléphone secondaire','tel'],['email','Adresse électronique','email']]],
 ['Situation administrative',[
  ['identity_type','Type de pièce d’identité',['CNI','Attestation d’identité','Passeport','Carte de résident','Extrait de naissance','Autre','Aucune']],['cni','Numéro de la pièce d’identité (facultatif)'],['identity_issue','Date de délivrance','date'],['identity_expiry','Date d’expiration','date'],['identity_place','Lieu de délivrance'],['acte','Numéro de l’acte de naissance'],['birth_registration_year','Année de déclaration de naissance','year'],['civil_registry','Centre d’état civil'],['voter_card','Possession d’une carte d’électeur',censusYesNo],['social_security','Possession d’un numéro de sécurité sociale',censusYesNo],['available_documents','Documents administratifs disponibles (liste)','textarea']]],
 ['Filiation et origine familiale',[
  ['father','Nom et prénoms du père biologique'],['father_status','Situation du père',['Vivant','Décédé','Inconnue']],['father_origin','Village d’origine du père'],['father_ref','Matricule du père (si connu)'],['mother','Nom et prénoms de la mère biologique'],['mother_status','Situation de la mère',['Vivante','Décédée','Inconnue']],['mother_origin','Village d’origine de la mère'],['mother_ref','Matricule de la mère (si connu)'],['family_name','Nom de la grande famille'],['head','Nom et prénoms complets du chef / responsable de famille','text',true],['parentage','Lien avec le chef de famille',['Chef de famille','Conjoint(e)','Enfant','Petit-enfant','Parent','Frère / sœur','Autre']],['guardian_name','Nom et prénoms du tuteur légal (si applicable)']]],
 ['Situation matrimoniale et ménage',[
  ['marital','Situation matrimoniale',['Célibataire','Marié(e)','Union libre','Divorcé(e)','Séparé(e)','Veuf / veuve']],['spouses','Conjoints actuels (nom complet | matricule facultatif, un par ligne)','textarea'],['children','Enfants biologiques (nom complet | matricule facultatif, un par ligne)','textarea'],['household','Nom du chef de ménage'],['dependants','Nombre de personnes à charge','number']]],
 ['Situation résidentielle',[
  ['residence','Lieu de résidence habituel','text',true],['region','Région de résidence'],['department','Département'],['commune','Commune / sous-préfecture'],['neighborhood','Quartier / secteur'],['adresse','Adresse ou repère du domicile'],['residency','Statut de résidence',['Permanent','Temporaire','Non-résident','Diaspora']],['arrival','Date d’installation dans la localité','date'],['previous_residence','Ancien lieu de résidence'],['arrival_reason','Motif d’installation','textarea'],['housing','Statut d’occupation du logement',['Propriétaire','Locataire','Hébergé(e)','Logement familial','Logement de fonction','Autre']],['gps','Localisation GPS facultative (latitude, longitude)','gps']]],
 ['Études et activité',[
  ['education','Niveau d’études',['Aucun','Préscolaire','Primaire','Secondaire','Technique / professionnel','Supérieur','Autre']],['diploma','Dernier diplôme obtenu'],['profession','Profession principale'],['employment','Situation professionnelle',['Salarié(e)','Fonctionnaire','Indépendant(e)','Commerçant(e)','Agriculteur','Artisan','Apprenti(e)','Élève / étudiant(e)','Retraité(e)','Sans emploi','Au foyer','Autre']],['workplace','Lieu de travail ou d’études'],['skills','Compétences / formation','textarea'],['activites','Activités agricoles, commerciales ou autres','textarea']]],
 ['Situation sanitaire et sociale (facultatif)',[
  ['disability','Situation de handicap',censusYesNo],['functional_difficulty','Type de handicap ou difficulté fonctionnelle (sans diagnostic médical)','textarea'],['assistance_need','Besoin d’assistance particulière','textarea'],['cmu','Couverture maladie universelle (CMU)',censusYesNo],['other_health_cover','Autre couverture médicale'],['health_access','Accès aux services de santé',['Facile','Difficile','Aucun accès','Préfère ne pas répondre']],['social_aid','Bénéficiaire d’une assistance sociale',censusYesNo],['vulnerability','Situation de vulnérabilité (si vous souhaitez la préciser)','textarea'],['social_support','Besoin d’accompagnement social',censusYesNo]]],
 ['Caractéristiques du logement',[
  ['dwelling_type','Type d’habitation',['Maison individuelle','Appartement','Cour commune','Habitation traditionnelle','Habitation précaire','Autre']],['room_count','Nombre de pièces','number'],['household_size','Nombre d’occupants du logement / ménage','number'],['wall_material','Matériaux des murs',['Béton / parpaings','Briques','Terre / banco','Bois','Autre']],['roof_type','Type de toiture',['Tôle','Tuile','Béton','Chaume','Autre']],['floor_type','Type de sol',['Carrelage','Ciment','Terre battue','Autre']],['electricity','Accès à l’électricité',['Oui','Non']],['energy_source','Source d’énergie principale'],['water','Source d’approvisionnement en eau potable'],['toilet_type','Type de toilettes',['WC avec chasse','Latrines','Toilettes partagées','Aucune','Autre']],['wastewater','Mode d’évacuation des eaux usées'],['waste_management','Mode de gestion des ordures ménagères'],['internet','Accès à Internet',censusYesNo]]],
 ['Participation communautaire',[
  ['association','Appartenance à une association (nom si applicable)'],['mutual','Appartenance à une mutuelle de développement'],['cooperative','Appartenance à une coopérative'],['women_group','Appartenance à un groupement de femmes'],['youth_group','Appartenance à une organisation de jeunesse'],['community_role','Responsabilité communautaire exercée'],['customary_role','Fonction coutumière'],['religious_role','Fonction religieuse (déclaration facultative)'],['community_availability','Disponibilité pour les activités communautaires',['Disponible','Selon les disponibilités','Non disponible','Préfère ne pas répondre']],['contribution','Domaine de contribution au développement local','textarea']]],
 ['Situation foncière et patrimoniale (facultatif)',[
  ['owns_house','Possession d’une maison',censusYesNo],['owns_urban_land','Possession d’un terrain urbain',censusYesNo],['owns_farm_land','Possession d’une parcelle agricole',censusYesNo],['owns_farm','Possession d’une exploitation agricole',censusYesNo],['owns_commercial','Possession d’un local commercial',censusYesNo],['owns_business','Possession d’une entreprise',censusYesNo],['property_locations','Localisation des biens (localité / secteur)','textarea'],['property_rights','Nature des droits détenus','textarea'],['property_documents','Documents justificatifs fonciers ou patrimoniaux disponibles (liste)','textarea']]],
 ['Personne à contacter en cas d’urgence',[
  ['emergency_name','Nom et prénoms'],['emergency_relation','Lien de parenté ou relation'],['emergency_phone','Numéro de téléphone','tel'],['emergency_residence','Lieu de résidence']]],
 ['Besoins et attentes de la population',[
  ['needs_priorities','Besoins prioritaires (plusieurs choix possibles)','multi'],['needs','Autres préoccupations','textarea'],['suggestions','Suggestions pour le développement de la localité','textarea']]],
 ['Déclarant',[
  ['declarant_type','Qualité de la personne remplissant la fiche',['Pour moi-même','Pour une personne que je représente légalement'],true],['declarant_name','Nom du représentant (si applicable)'],['declarant_phone','Téléphone du représentant','tel'],['observations','Informations complémentaires','textarea']]]
];
const censusGroups=[
 ['Identité de la personne',[
  ['surname','Nom de famille','text',true],['given_names','Prénoms','text',true],['maiden_name','Nom de jeune fille (si applicable)'],['sex','Sexe',['Masculin','Féminin','Non précisé'],true],['birth','Date de naissance','date'],['birthplace','Lieu de naissance'],['portrait','Photo d’identité (facultative)','file'],['nationality','Nationalité'],['origin_country','Pays d’origine'],['origin_region','Région d’origine'],['origine','Village d’origine'],['phone','Numéro de téléphone principal','tel'],['phone_secondary','Numéro de téléphone secondaire','tel'],['email','Adresse électronique','email']]],
 ['Situation administrative',[
  ['identity_type','Type de pièce d’identité',['CNI','Attestation d’identité','Passeport','Carte de résident','Extrait de naissance','Autre','Aucune']],['cni','Numéro de la pièce d’identité (facultatif)'],['identity_issue','Date de délivrance','date'],['identity_expiry','Date d’expiration','date'],['identity_place','Lieu de délivrance'],['identity_front','Importer le recto de la pièce','file'],['identity_back','Importer le verso de la pièce','file'],['acte','Numéro de l’acte de naissance'],['birth_registration_year','Année de déclaration de naissance','year'],['civil_registry','Centre d’état civil'],['birth_certificate','Importer l’acte de naissance','file']]],
 ['Filiation et origine familiale',[
  ['father','Nom et prénoms du père biologique'],['father_status','Situation du père',['Vivant','Décédé','Inconnue']],['father_origin','Village d’origine du père'],['father_ref','Matricule du père (si connu)'],['mother','Nom et prénoms de la mère biologique'],['mother_status','Situation de la mère',['Vivante','Décédée','Inconnue']],['mother_origin','Village d’origine de la mère'],['mother_ref','Matricule de la mère (si connu)'],['paternal_grandfather','Nom et prénoms du grand-père paternel'],['paternal_grandmother','Nom et prénoms de la grand-mère paternelle'],['maternal_grandfather','Nom et prénoms du grand-père maternel'],['maternal_grandmother','Nom et prénoms de la grand-mère maternelle'],['head','Nom et prénoms complets du chef / responsable de famille','text',true],['parentage','Lien avec le chef de famille',['Chef de famille','Conjoint(e)','Enfant','Petit-enfant','Parent','Frère / sœur','Autre']],['guardian_name','Nom et prénoms du tuteur légal (si applicable)']]],
 ['Situation matrimoniale et ménage',[
  ['marital','Situation matrimoniale',['Célibataire','Marié(e)','Union libre','Divorcé(e)','Séparé(e)','Veuf / veuve']],['spouses','Liste des conjoints actuels','relations'],['children','Liste des enfants biologiques','relations'],['household','Nom du chef de ménage'],['dependants','Nombre de personnes à charge','number']]],
 ['Situation résidentielle',[
  ['residence','Lieu de résidence habituel','text',true],['region','Région de résidence'],['department','Département'],['commune','Commune / sous-préfecture'],['neighborhood','Quartier / secteur'],['adresse','Adresse ou repère du domicile'],['residency','Statut de résidence',['Permanent','Temporaire','Non-résident','Diaspora']],['arrival','Date d’installation dans la localité','date'],['arrival_reason','Motif d’installation','textarea'],['housing','Statut d’occupation du logement',['Propriétaire','Locataire','Hébergé(e)','Logement familial','Logement de fonction','Autre']],['gps','Localisation GPS (facultative)','gps']]],
 ['Caractéristiques du logement',[
  ['dwelling_type','Type d’habitation',['Maison individuelle','Appartement','Cour commune','Habitation traditionnelle','Habitation précaire','Autre']],['room_count','Nombre de pièces','number'],['household_size','Nombre d’occupants du logement / ménage','number'],['wall_material','Matériaux des murs',['Béton / parpaings','Briques','Terre / banco','Bois','Autre']],['roof_type','Type de toiture',['Tôle','Tuile','Béton','Chaume','Autre']],['floor_type','Type de sol',['Carrelage','Ciment','Terre battue','Autre']],['electricity','Accès à l’électricité',['Oui','Non']],['energy_source','Source d’énergie principale'],['water','Source d’approvisionnement en eau potable'],['toilet_type','Type de toilettes',['WC avec chasse','Latrines','Toilettes partagées','Aucune','Autre']],['wastewater','Mode d’évacuation des eaux usées'],['waste_management','Mode de gestion des ordures ménagères'],['internet','Accès à Internet',censusYesNo]]],
 ['Études et activité professionnelle',[
  ['education','Niveau d’études',['Aucun','Préscolaire','Primaire','Secondaire','Technique / professionnel','Supérieur','Autre']],['diploma','Dernier diplôme obtenu'],['profession','Profession principale'],['employment','Situation professionnelle',['Salarié(e)','Fonctionnaire','Indépendant(e)','Commerçant(e)','Agriculteur','Artisan','Apprenti(e)','Élève / étudiant(e)','Retraité(e)','Sans emploi','Au foyer','Autre']],['workplace','Lieu de travail ou d’études'],['skills','Compétences / formation','textarea'],['activites','Activités agricoles, commerciales ou autres','textarea']]],
 ['Situation sanitaire et sociale (facultatif)',[
  ['disability','Situation de handicap',censusYesNo],['functional_difficulty','Type de handicap ou difficulté fonctionnelle (sans diagnostic médical)','textarea'],['assistance_need','Besoin d’assistance particulière','textarea'],['cmu','Couverture maladie universelle (CMU)',censusYesNo],['cmu_number','Numéro de CMU'],['cmu_front','Importer le recto de la carte CMU','file'],['cmu_back','Importer le verso de la carte CMU','file'],['health_access','Accès aux services de santé',['Facile','Difficile','Aucun accès','Préfère ne pas répondre']],['social_aid','Bénéficiaire d’une assistance sociale',censusYesNo],['vulnerability','Situation de vulnérabilité (si vous souhaitez la préciser)','textarea'],['social_support','Besoin d’accompagnement social',censusYesNo]]],
 ['Participation communautaire',[
  ['association','Appartenance à une association','membership'],['mutual','Appartenance à une mutuelle de développement','membership'],['cooperative','Appartenance à une coopérative','membership'],['women_group','Appartenance à un groupement de femmes','membership'],['youth_group','Appartenance à une organisation de jeunesse','membership'],['community_role','Responsabilité communautaire exercée'],['customary_role','Fonction coutumière'],['religious_affiliation','Appartenance religieuse (déclaration facultative)'],['community_availability','Disponibilité pour les activités communautaires',['Disponible','Selon les disponibilités','Non disponible','Préfère ne pas répondre']],['contribution','Domaine de contribution au développement local','textarea']]],
 ['Situation foncière et patrimoniale (facultatif)',[
  ['owns_house','Possession d’une maison',censusYesNo],['owns_urban_land','Possession d’un terrain urbain',censusYesNo],['owns_farm_land','Possession d’une parcelle agricole',censusFarmLand],['farm_land_location','Localisation de la parcelle agricole'],['owns_farm','Possession d’une exploitation agricole',censusFarm],['farm_location','Localisation de l’exploitation agricole'],['owns_business','Possession d’une entreprise',censusYesNo],['property_documents','Documents justificatifs fonciers ou patrimoniaux disponibles (liste)','textarea']]],
 ['Personne à contacter en cas d’urgence',[
  ['emergency_name','Nom et prénoms'],['emergency_relation','Lien de parenté ou relation'],['emergency_phone','Numéro de téléphone','tel'],['emergency_residence','Lieu de résidence']]],
 ['Besoins et attentes',[
  ['needs_priorities','Besoins prioritaires (plusieurs choix possibles)','multi'],['needs','Autres préoccupations','textarea'],['suggestions','Suggestions pour le développement de la localité','textarea']]],
 ['Identification du déclarant',[
  ['declarant_type','Qualité de la personne remplissant la fiche',['Pour moi-même','Pour une personne que je représente légalement'],true],['declarant_name','Nom du représentant (si applicable)'],['declarant_phone','Téléphone du représentant','tel'],['observations','Informations complémentaires','textarea']]]
];
const censusFields=censusGroups.flatMap(g=>g[1]).filter(([, ,t])=>t!=='file');
const censusLegacyName=['name','Nom et prénoms complets (ancien formulaire)'];
const censusLegacyFields=[censusLegacyName,...censusLegacyGroups.flatMap(g=>g[1]).filter(([k])=>!censusFields.some(([v])=>v===k))];
const censusReviewGroups=data=>{
 const old=censusLegacyFields.filter(([k])=>data[k]);
 return [...censusGroups.map(([title,fields])=>[title,fields.filter(([, ,t])=>t!=='file')]),...(old.length?[['Informations historiques (ancien formulaire)',old]]:[])];
};
const censusReviewFields=data=>censusReviewGroups(data).flatMap(g=>g[1]);
const censusFullName=data=>data.surname&&data.given_names?[data.surname,data.given_names].join(' '):data.name||'';
// V1.3.16 : permissions de modification du recensement (par membre).
const profileGroups=[
 ['contacts','Coordonnées',['phone','phone_secondary','email']],
 ['residence','Résidence et adresse',['residence','region','department','commune','neighborhood','adresse','residency','arrival','arrival_reason','housing','gps']],
 ['logement','Caractéristiques du logement',censusGroups[5][1].map(x=>x[0])],
 ['etudes','Études et activité professionnelle',censusGroups[6][1].map(x=>x[0])],
 ['menage','Situation matrimoniale et ménage',['marital','household','dependants']],
 ['sante','Situation sanitaire et sociale',['disability','functional_difficulty','assistance_need','cmu','health_access','social_aid','vulnerability','social_support']],
 ['communaute','Participation communautaire',censusGroups[8][1].map(x=>x[0])],
 ['patrimoine','Situation foncière et patrimoniale',censusGroups[9][1].map(x=>x[0])],
 ['urgence','Contact d’urgence',censusGroups[10][1].map(x=>x[0])],
 ['besoins','Besoins et attentes',censusGroups[11][1].map(x=>x[0])]
];
const profileEligible=new Set(profileGroups.flatMap(x=>x[2]));
const sensitiveProfile=new Set(['gps','marital','household','dependants','religious_affiliation','religious_role',...profileGroups.filter(x=>['sante','patrimoine'].includes(x[0])).flatMap(x=>x[2])]);
const profileRequestKey=id=>'bk:profile:request:'+id;
const censusArchivePrefix='bk:census:archive:';
const profilePermissionKey=id=>'bk:profile:permissions:'+id;
const profileChangesKey=id=>'bk:profile:changes:'+id;
const profileField=(def,value,required=false)=>{
 const [k,l,t]=def;
 if(Array.isArray(t))return select(l,k,[['','Non renseigné'],...t.map(x=>[x,x]),...(value&&!t.includes(value)?[[value,value+' (valeur existante)']]:[])],value);
 return field(l+(t==='gps'?' (latitude, longitude)':t==='multi'?' (séparer les choix par ; )':t==='relations'?' (une personne par ligne, nom | matricule)':''),k,value,['textarea','multi','relations'].includes(t)?'textarea':['date','email','tel','number','year'].includes(t)?(t==='year'?'number':t):'text',required);
};
const readProfileValue=(f,def)=>{
 const [k,l,t,required]=def,raw=String(f.get(k)||'').trim(),max=['textarea','relations','multi'].includes(t)?4000:250;
 assert(raw.length<=max,'Champ trop long : '+l);
 if(!raw)return '';
 if(Array.isArray(t))assert(t.includes(raw),'Valeur invalide : '+l);
 if(t==='date')assert(/^\d{4}-\d{2}-\d{2}$/.test(raw)&&!isNaN(Date.parse(raw))&&new Date(raw).toISOString().slice(0,10)===raw,'Date invalide : '+l);
 if(t==='number')assert(/^\d+$/.test(raw)&&Number(raw)<=1000,'Nombre invalide : '+l);
 if(t==='year')assert(/^\d{4}$/.test(raw)&&Number(raw)>=1900&&Number(raw)<=new Date().getUTCFullYear(),'Année invalide : '+l);
 if(t==='email')assert(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw),'Adresse électronique invalide.');
 if(t==='gps'){const m=raw.match(/^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/);assert(m&&Math.abs(Number(m[1]))<=90&&Math.abs(Number(m[2]))<=180,'Coordonnées GPS invalides.');}
 if(t==='multi'){const choices=[...new Set(raw.split(';').map(x=>x.trim()).filter(Boolean))];assert(choices.every(x=>censusNeeds.includes(x)),'Besoins prioritaires invalides.');return choices.join('; ');}
 if(t==='relations'){const rows=raw.split(/[\n;]/).map(x=>x.trim()).filter(Boolean);assert(rows.length<=100&&rows.every(x=>{const [n,r,...rest]=x.split('|');return n.trim()&&n.length<=250&&!rest.length&&(!r||parseMatricule(r.trim()))}),'Liste familiale invalide.');return rows.join('\n');}
 return raw;
};
const censusStates=[['pending','À vérifier'],['approved','Validée'],['refused','Rejetée']];
const censusRef=id=>'REC-'+id.slice(0,12).toUpperCase();
const censusName=v=>normalizeFamilyHead(v);
const censusJSON=v=>{try{return JSON.parse(v||'{}')}catch{return {}}};
const censusFileInputs=['portrait','identity_front','identity_back','birth_certificate','cmu_front','cmu_back','documents'];
const censusFileField=(k,l)=>'<label>'+esc(l)+'<input type="file" name="'+k+'" accept="'+(k==='portrait'?'.jpg,.jpeg,.png,.webp':'.pdf,.docx,.jpg,.jpeg,.png,.webp')+'" data-census-file></label>';
const censusCondition={cmu_number:['cmu','Oui'],cmu_front:['cmu','Oui'],cmu_back:['cmu','Oui'],farm_land_location:['owns_farm_land','!Aucune'],farm_location:['owns_farm','!Aucune'],declarant_name:['declarant_type','Pour une personne que je représente légalement'],declarant_phone:['declarant_type','Pour une personne que je représente légalement']};
const censusIsActive=(k,get)=>{const c=censusCondition[k];if(!c)return true;const v=get(c[0]);return c[1][0]==='!'?!!v&&v!==c[1].slice(1):v===c[1]};
const censusReadValue=(f,k,t)=>{
 if(t==='multi')return [...new Set(f.getAll(k).map(v=>String(v).trim()))].filter(Boolean).join('; ');
 if(t==='membership'&&f.has(k+'_membership')){const choice=pick(f,k+'_membership',60);return choice==='Oui'?pick(f,k+'_name',250):choice;}
 if(t==='gps'&&(f.has('gps_lat')||f.has('gps_lon'))){const lat=pick(f,'gps_lat',40),lon=pick(f,'gps_lon',40);return lat||lon?lat+', '+lon:'';}
 if(t==='relations'&&(f.has(k+'_name')||f.has(k+'_ref'))){
  const names=f.getAll(k+'_name').map(x=>String(x).trim()),refs=f.getAll(k+'_ref').map(x=>String(x).trim());
  return names.map((name,i)=>name||refs[i]?name+(refs[i]?' | '+refs[i]:''):'').filter(Boolean).join('\n');
 }
 return pick(f,k,t==='textarea'||t==='relations'?4000:250);
};
const censusRelationRow=(k,n='',r='')=>'<div class="census-relation-row" data-census-relation-row><label>Nom et prénoms<input name="'+k+'_name" value="'+esc(n)+'" maxlength="250"></label><label>Matricule (facultatif)<input name="'+k+'_ref" value="'+esc(r)+'" maxlength="40" placeholder="BK-M-000001"></label><button type="button" class="secondary" data-census-remove aria-label="Retirer cette personne">Retirer</button></div>';
const censusInput=([k,l,t,required],values={})=>{
 const label=l+(required?' *':''),v=values[k]||'';
 let content;
 if(t==='file')content=censusFileField(k,l);
 else if(Array.isArray(t))content='<label>'+esc(label)+'<select name="'+k+'" '+(required?'required':'')+'><option value="">Sélectionner</option>'+t.map(option=>'<option '+(option===v?'selected':'')+'>'+esc(option)+'</option>').join('')+'</select></label>';
 else if(t==='membership'){
  const choice=v?(censusYesNo.includes(v)?v:'Oui'):'',name=choice==='Oui'?v:'';
  content='<div><label>'+esc(label)+'<select name="'+k+'_membership"><option value="">Sélectionner</option>'+censusYesNo.map(o=>'<option '+(o===choice?'selected':'')+'>'+esc(o)+'</option>').join('')+'</select></label><div class="census-conditional" data-census-condition="'+k+'_membership" data-census-value="Oui" '+(choice==='Oui'?'':'hidden')+'><label>Préciser le nom<input name="'+k+'_name" value="'+esc(name)+'" maxlength="250"></label></div></div>';
 }
 else if(t==='multi')content='<fieldset class="census-options"><legend>'+esc(label)+'</legend><div class="census-option-grid">'+censusNeeds.map(option=>'<label><input type="checkbox" class="check" name="'+k+'" value="'+esc(option)+'" '+(v.split('; ').includes(option)?'checked':'')+'> '+esc(option)+'</label>').join('')+'</div></fieldset>';
 else if(t==='number'||t==='year')content='<label>'+esc(label)+'<input type="number" min="'+(t==='year'?1900:0)+'" max="'+(t==='year'?new Date().getUTCFullYear():1000)+'" step="1" name="'+k+'" value="'+esc(v)+'"></label>';
 else if(t==='gps'){const [lat='',lon='']=v.split(',').map(x=>x.trim());content='<fieldset class="census-options"><legend>'+esc(label)+'</legend><div class="formgrid"><label>Latitude<input name="gps_lat" type="number" min="-90" max="90" step="any" value="'+esc(lat)+'" placeholder="7.7000"></label><label>Longitude<input name="gps_lon" type="number" min="-180" max="180" step="any" value="'+esc(lon)+'" placeholder="-5.2000"></label></div></fieldset>';}
 else if(t==='relations'){const items=v?v.split(/\n|;/).map(x=>x.split('|').map(y=>y.trim())):[['','']];content='<fieldset class="census-options" data-census-relations="'+k+'"><legend>'+esc(label)+'</legend><div data-census-rows>'+items.map(([n,r])=>censusRelationRow(k,n,r)).join('')+'</div><template>'+censusRelationRow(k)+'</template><button type="button" class="secondary" data-census-add>+ Ajouter '+(k==='spouses'?'un conjoint':'un enfant')+'</button></fieldset>';}
 else content=field(label,k,v,t||'text',!!required);
 const wide=['textarea','relations','multi','gps'].includes(t),file=t==='file',condition=censusCondition[k];
 return '<div class="census-cell'+(wide?' census-wide':'')+(file?' census-file-cell':'')+(t==='membership'?' census-membership':'')+(condition?' census-conditional':'')+'" data-census-key="'+esc(k)+'"'+(condition?' data-census-condition="'+esc(condition[0])+'" data-census-value="'+esc(condition[1])+'" '+(censusIsActive(k,n=>values[n]||'')?'':'hidden'):'')+'>'+content+'</div>';
};
// The public tracking number is the same 12-hex reference already issued in V1.3.8.
const censusTrack=(token,tracking={})=>{
 const {reference='',row=null,error=''}=tracking;
 const state=row?.status==='approved'?['approved','Recensement validé','Votre dossier a été validé et intégré au registre de la population. Adressez-vous à la chefferie pour vos identifiants si nécessaire.']:row?.status==='refused'?['refused','Recensement rejeté','Votre dossier n’a pas été retenu. Contactez la chefferie avec votre numéro d’enregistrement pour connaître la suite à donner.']:row?.complement?['pending','À compléter','La chefferie demande un complément. Contactez-la avec votre numéro d’enregistrement.']:row?.checking?['pending','En cours de vérification','Votre dossier est en cours d’examen par l’administration.']:['pending','En attente de vérification','Votre dossier a été reçu et attend son examen par l’administration.'];
 const result=error?'<div class="alert error census-track-result" role="alert">'+esc(error)+'</div>':row?'<div class="census-track-result census-status-'+state[0]+'" role="status"><span class="census-status-label">'+esc(state[1])+'</span><p>'+esc(state[2])+'</p>'+detail([['Numéro d’enregistrement',reference],['Date de dépôt',String(row.created||'').slice(0,10)],...(row.reviewed?[['Date de traitement',String(row.reviewed).slice(0,10)]]:[])])+'</div>':'';
 return '<section id="suivi" class="card census-track"><div class="census-track-head"><h1>Vérifier l’état de mon recensement</h1><p>Vous avez déjà déposé un dossier ? Saisissez le numéro d’enregistrement qui vous a été remis.</p></div><form method="post" action="/recensement/suivi" class="census-track-form"><input type="hidden" name="census_csrf" value="'+esc(token)+'"><input type="hidden" name="census_action" value="track"><label for="census-reference">Numéro d’enregistrement<input id="census-reference" name="reference" type="text" maxlength="40" value="'+esc(reference)+'" placeholder="REC-XXXXXXXXXXXX" autocomplete="off" spellcheck="false" autocapitalize="characters" required></label><button type="submit">Vérifier l’état</button></form>'+result+'<p class="muted census-track-hint">Seul l’état du dossier est affiché. Conservez votre numéro et ne le communiquez pas inutilement.</p></section>';
};
const censusTrackingPage=(token,tracking={},session=null)=>publicHeader(session,'/recensement/suivi')+'<main class="public-content census-page census-tracking-page">'+censusTrack(token,tracking)+'</main>';
const censusIndex=()=>'<details class="census-index"><summary>Accéder directement à une rubrique</summary><nav aria-label="Rubriques du recensement">'+[...censusGroups.map(x=>x[0]),'Photographie et pièces justificatives','Déclaration et confidentialité'].map((title,i)=>'<a href="#census-section-'+(i+1)+'"><span>'+String(i+1).padStart(2,'0')+'</span>'+esc(title)+'</a>').join('')+'</nav></details>';
const censusPublic=(token,values=censusDefaults,error='',session=null)=>publicHeader(session,'/recensement')+'<main class="public-content census-page"><div class="census-banner"><p class="eyebrow">Village de Bouakro · Commune de Diabo</p><h1>FICHE INDIVIDUELLE DE RECENSEMENT DE LA POPULATION</h1><p>Remplissez une fiche par personne. Le service est gratuit</p><div class="census-banner-actions">'+link('/recensement/suivi','Suivre mon recensement','btn census-banner-follow')+'</div></div>'+censusIndex()+'<div class="card census-form"><p class="muted">Les champs marqués * sont obligatoires. Les informations facultatives peuvent rester vides. Les valeurs préremplies sont modifiables.</p>'+(error?'<div class="alert error" role="alert">'+esc(error)+'<p>Les champs saisis sont conservés. Sélectionnez à nouveau les fichiers et confirmez la déclaration.</p></div>':'')+'<form method="post" action="/recensement" enctype="multipart/form-data"><input type="hidden" name="census_csrf" value="'+esc(token)+'"><input type="hidden" name="census_version" value="1311">'+censusGroups.map(([title,fields],i)=>sectionForm(String(i+1).padStart(2,'0'),title,'','<div class="formgrid census-fields">'+fields.map(x=>censusInput(x,values)).join('')+'</div>','census-section-'+(i+1))).join('')+sectionForm('14','Photographie d’identité et pièces justificatives','La photo d’identité est à importer dans la rubrique 01. Vous pouvez ajouter des pièces complémentaires ci-dessous.','<div class="record-upload"><label>Documents d’état civil, diplômes, documents fonciers, patrimoniaux et autres justificatifs<input type="file" name="documents" multiple accept=".pdf,.docx,.jpg,.jpeg,.png,.webp" data-census-file></label><p data-census-file-status class="muted" aria-live="polite">Formats PDF, DOCX, JPEG, PNG et WebP · 10 fichiers maximum, 5 Mo par fichier, toutes rubriques confondues. Transmission facultative.</p></div>','census-section-14')+sectionForm('15','Déclaration et confidentialité','','<p>Les données personnelles et les documents fournis, les informations relatives à la santé, au patrimoine, à la religion et à la localisation GPS et les pièces justificatives recueillies servent exclusivement au recensement et à la gestion du registre familial. Elles ne sont pas destinées à être rendues publiques.</p><p>Pour toute demande de rectification des informations enregistrées, le déclarant est invité à contacter la chefferie.</p><div class="census-declaration"><h3>Déclaration sur l’honneur</h3><label class="census-consent"><input type="checkbox" class="check" name="consent" value="1" required><span>Je confirme l’exactitude des informations déclarées, à ma connaissance, et certifie être autorisé(e) à les transmettre.</span></label></div><div class="census-submit-row"><button class="census-submit">Envoyer mon dossier de recensement</button></div>','census-section-15')+'</form></div></main>';


export default {async fetch(req,env){
 const u=new URL(req.url), path=u.pathname.replace(/\/$/,'')||'/', parts=path.split('/').filter(Boolean);
 if(['/style.css','/app.js','/village.svg','/chef-bouakro.jpg','/chef-tenue-traditionnelle.jpg','/chef-bouakro-transparent.png','/logo-bouakro.png'].includes(path))return env.ASSETS.fetch(req);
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
 const loadHistory=async()=>{const row=await one('SELECT value FROM bk_settings WHERE key=?',historyKey);return {raw:row?.value??null,data:row?JSON.parse(row.value):historyDefault};};
 const audit=(s,action,d)=>run('INSERT INTO bk_audit(actor,action,detail) VALUES(?,?,?)',s.role==='admin'?'admin':ref(s.member_id),action,String(d));
 let s=null,populationIdentifier='',loginAttemptToken=null,loginAttemptAdmin=false,loginAttemptReturn='',censusRetry=null;
 try{
 assert(db,'D1 non configurée. Appliquez le schéma SQL.',503);
 const token=req.headers.get('cookie')?.match(/(?:^|;\s*)bk_session=([a-f0-9]{48})(?:;|$)/)?.[1];
 if(token)s=await one('SELECT s.*,m.name,m.expiry FROM bk_sessions s LEFT JOIN bk_members m ON m.id=s.member_id WHERE token=? AND expires>? AND (s.role=\'admin\' OR m.archived=0)',await digest(token),Date.now());
 if(s?.role==='population'&&!await one('SELECT m.id FROM bk_members m JOIN bk_families f ON f.id=m.family_id WHERE m.id=? AND m.archived=0 AND f.archived=0',s.member_id))s=null;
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
  const limit=path==='/recensement'?52*1024*1024:path==='/recensement/suivi'?32768:12582912;const size=Number(req.headers.get('content-length')||0);assert(size<=limit,'Fichier trop volumineux',413);
  if(path==='/recensement'||path==='/recensement/suivi'){
   // Bound streamed multipart bodies without retaining an additional array of chunks.
   assert(req.body,'Formulaire manquant.');
   let total=0,tooLarge=false;
   const capped=req.body.pipeThrough(new TransformStream({transform(chunk,controller){total+=chunk.byteLength;if(total>limit){tooLarge=true;controller.error(new Error('Dossier trop volumineux'));}else controller.enqueue(chunk);}}));
   try{f=await new Response(capped,{headers:{'content-type':req.headers.get('content-type')||''}}).formData()}catch{throw new Err(tooLarge?'Dossier trop volumineux.':'Format de formulaire invalide.',tooLarge?413:400);}

  }else f=await req.formData();
  if(path!=='/login'&&path!=='/recensement'&&path!=='/recensement/suivi'){assert(s,'Connectez-vous',401);assert(equal(pick(f,'csrf'),s.csrf),'Session invalide',403)}
 }else assert(req.method==='GET','Méthode non autorisée',405);
 if(path==='/recensement'||path==='/recensement/suivi'){
  const cookie=req.headers.get('cookie')?.match(/(?:^|;\s*)__Host-bk_census=([a-f0-9]{48})(?:;|$)/)?.[1];
  const newCookie=t=>'__Host-bk_census='+t+'; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=7200';
  if(!f){const t=cookie||random();if(path==='/recensement/suivi')return html(page('Suivi du recensement',censusTrackingPage(t,{},s)),200,{'set-cookie':newCookie(t)});const vals={...censusDefaults};if(s?.role==='admin'&&u.searchParams.get('famille')){const family=await one('SELECT name,head FROM bk_families WHERE id=? AND archived=0',u.searchParams.get('famille'));if(family)vals.head=family.head;}return html(page('Recensement',censusPublic(t,vals,'',s)),200,{'set-cookie':newCookie(t)});}
  assert(cookie&&equal(pick(f,'census_csrf'),cookie),'Formulaire expiré. Revenez à la page Recensement.',403);
  if(path==='/recensement/suivi'||pick(f,'census_action')==='track'){
   // Separate throttling: a lookup never submits a new dossier or uses the submission quota.
   const key='census:track:'+await digest(req.headers.get('CF-Connecting-IP')||'local'), window=Math.floor(Date.now()/3600000);
   await run('INSERT INTO bk_rate VALUES(?,?,1) ON CONFLICT(key) DO UPDATE SET attempts=CASE WHEN window=excluded.window THEN attempts+1 ELSE 1 END,window=excluded.window',key,window);
   const renderTracking=(tracking,status=200)=>html(page('Suivi du recensement',censusTrackingPage(cookie,tracking,s)),status,{'set-cookie':newCookie(cookie)});
   if((await one('SELECT attempts FROM bk_rate WHERE key=?',key)).attempts>30)return renderTracking({error:'Trop de vérifications. Réessayez dans une heure.'},429);
   const raw=pick(f,'reference',40).toUpperCase();
   const normalized=raw.replace(/\s+/g,'');
   const match=normalized.match(/^(?:REC-?)?([0-9A-F]{12})$/);
   if(!match)return renderTracking({reference:raw,error:'Saisissez un numéro d’enregistrement valide, au format REC- suivi de 12 caractères.'},400);
   const prefix=match[1].toLowerCase(),reference='REC-'+match[1];
   // Indexed primary-key range: never expose a full ID, name, documents or internal notes.
   const rows=await all("SELECT status,created,reviewed,EXISTS(SELECT 1 FROM bk_settings WHERE key='bk:census:complement:'||bk_census.id) AS complement,EXISTS(SELECT 1 FROM json_each(bk_census.decisions) WHERE value IN ('approved','refused')) AS checking FROM bk_census WHERE id>=? AND id<? AND NOT EXISTS(SELECT 1 FROM bk_settings WHERE key='bk:census:archive:'||bk_census.id) LIMIT 2",prefix,prefix+'g');
   if(rows.length!==1)return renderTracking({reference,error:'Impossible de retrouver un dossier unique avec ce numéro. Vérifiez votre référence ou contactez la chefferie.'},404);
   return renderTracking({reference,row:rows[0]});
  }
  censusRetry={token:cookie,values:Object.fromEntries(censusFields.map(([k,l,t])=>[k,censusReadValue(f,k,t)]))};
  const cid=await digest('census:'+cookie);
  const success=()=>html(page('Dossier transmis',publicHeader(s,'/recensement')+'<main class="public-content">'+card('<h1>Dossier transmis avec succès</h1><p>Votre déclaration est en attente de vérification administrative.</p><p>Référence du dossier : <strong>'+esc(censusRef(cid))+'</strong></p><p>Conservez cette référence. Aucun compte ou lien familial n’est créé avant validation.</p><div class="actions">'+btn('/recensement/suivi','Suivre mon recensement')+btn('/recensement','Recenser une autre personne')+btn('/','Accueil')+'</div>')+'</main>'),200,{'set-cookie':newCookie(random())});
  if(await one('SELECT id FROM bk_census WHERE id=?',cid))return success();
  const rateKey='census:'+await digest(req.headers.get('CF-Connecting-IP')||'local'), t=Math.floor(Date.now()/3600000);
  await run('INSERT INTO bk_rate VALUES(?,?,1) ON CONFLICT(key) DO UPDATE SET attempts=CASE WHEN window=excluded.window THEN attempts+1 ELSE 1 END,window=excluded.window',rateKey,t);
  assert((await one('SELECT attempts FROM bk_rate WHERE key=?',rateKey)).attempts<=30,'Trop de dépôts. Réessayez dans une heure.',429);
  assert(chk(f,'consent'),'Confirmez la déclaration et l’autorisation de transmission.');
  const data={};
  // Accept the old complete-name field for a form opened before this update.
  const legacyName=pick(f,'name',250),legacy=pick(f,'census_version')!=='1311'&&legacyName&&!pick(f,'surname')&&!pick(f,'given_names');
  if(legacy)data.name=legacyName;
  const modern=pick(f,'census_version')==='1311';
  const intakeFields=modern?censusFields:[...censusFields,...censusLegacyFields.filter(([k])=>k!=='name')];
  for(const [k,l,type,required] of intakeFields){
   if(modern&&!censusIsActive(k,n=>pick(f,n)))continue;
   const v=modern&&type==='relations'&&!f.has(k+'_name')&&!f.has(k+'_ref')?'':censusReadValue(f,k,type);
   assert(!required||v||(legacy&&['surname','given_names'].includes(k)),'Champ obligatoire : '+l);
   if(v&&Array.isArray(type))assert(type.includes(v)||(!modern&&['owns_farm','owns_farm_land'].includes(k)&&censusYesNo.includes(v)),'Valeur invalide : '+l);
   if(v&&type==='date')assert(/^\d{4}-\d{2}-\d{2}$/.test(v)&&!isNaN(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v,'Date invalide : '+l);
   if(v&&type==='number')assert(/^\d+$/.test(v)&&Number(v)<=(k==='estimated_age'?130:1000),'Nombre invalide : '+l);
   if(v&&type==='year')assert(/^\d{4}$/.test(v)&&Number(v)>=1900&&Number(v)<=new Date().getUTCFullYear(),'Année invalide : '+l);
   if(v&&type==='multi')assert(v.split('; ').every(x=>censusNeeds.includes(x)),'Besoins prioritaires invalides.');
   if(v&&type==='gps'){const m=v.match(/^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/);assert(m&&Math.abs(Number(m[1]))<=90&&Math.abs(Number(m[2]))<=180,'Coordonnées GPS invalides : utilisez latitude, longitude.');}
   if(type==='membership'&&modern){
    const choice=pick(f,k+'_membership');assert(!choice||censusYesNo.includes(choice),'Réponse invalide : '+l);assert(choice!=='Oui'||v,'Précisez le nom : '+l);
    if(!choice)continue;
   }
   if(type==='relations'&&modern){
    const names=f.getAll(k+'_name'),refs=f.getAll(k+'_ref');
    assert(names.length===refs.length&&names.length<=100,'Liste familiale invalide.');
    for(let i=0;i<names.length;i++){const n=String(names[i]).trim(),r=String(refs[i]).trim();assert(!r||n,'Indiquez le nom associé au matricule.');assert(n.length<=250&&!/[|;\r\n]/.test(n),'Nom de proche invalide.');assert(!r||parseMatricule(r),'Matricule de proche invalide.');}
    assert(v.length<=4000,'Liste de proches trop longue.');
   }
   if(v)data[k]=v;
  }
  assert(censusFullName(data),'Renseignez le nom de famille et les prénoms.');
  assert(!data.birth||data.birth<=new Date().toISOString().slice(0,10),'Date de naissance future.');
  if(data.birth)delete data.estimated_age; // the date is the single source of age
  assert(!data.identity_issue||!data.identity_expiry||data.identity_issue<=data.identity_expiry,'La date d’expiration doit suivre la délivrance.');

  assert(data.declarant_type!=='Pour une personne que je représente légalement'||data.declarant_name,'Indiquez le nom du représentant.');
  const uploads=[];
  for(const slot of censusFileInputs){
   const list=f.getAll(slot).filter(x=>typeof x!=='string'&&x.name);
   assert(slot==='documents'||list.length<=1,'Un seul fichier par emplacement : '+(censusFileLabels[slot]||slot));
   assert(!list.length||censusIsActive(slot,k=>data[k]||''),'Les pièces CMU sont réservées aux déclarations CMU « Oui ».');
   for(const file of list){assert(file.size<=5*1024*1024,'Chaque fichier doit faire au maximum 5 Mo : '+file.name,413);uploads.push({slot,file});}
  }
  assert(uploads.length<=10,'Maximum 10 fichiers au total, toutes rubriques confondues.');
  if(uploads.length)assert(env.city_r2,'Stockage des documents indisponible.',503);
  const staged=[];
  try{
   for(const {slot,file} of uploads){
    const x=await prepareOneRecordFile(file);
    if(slot==='portrait')assert(x.mime.startsWith('image/'),'Le portrait doit être une image.');
    const name=slot==='documents'||slot==='portrait'?x.name:(censusFileLabels[slot]+' - '+x.name).slice(0,260);
    await env.city_r2.put(x.id,x.bytes,{httpMetadata:{contentType:x.mime}});
    staged.push({id:x.id,name,mime:x.mime,size:x.bytes.length,kind:slot==='portrait'?'portrait':'document'});
   }
   await db.batch([sql('INSERT INTO bk_census(id,name,head,data) VALUES(?,?,?,?)',cid,censusFullName(data),data.head,JSON.stringify(data)),...staged.map(x=>sql('INSERT INTO bk_census_files(id,census_id,filename,mime,bytes,kind) VALUES(?,?,?,?,?,?)',x.id,cid,x.name,x.mime,x.size,x.kind))]);
  }catch(e){for(const x of staged){try{if(!await one('SELECT id FROM bk_census_files WHERE id=?',x.id))await env.city_r2.delete(x.id)}catch{}}if(await one('SELECT id FROM bk_census WHERE id=?',cid))return success();throw e;}
  return success();
 }

 if(path==='/login'&&f){
  const loginCookie=req.headers.get('cookie')?.match(/(?:^|;\s*)__Host-bk_login=([a-f0-9]{48})(?:;|$)/)?.[1];
  assert(loginCookie&&equal(pick(f,'login_csrf'),loginCookie),'Formulaire de connexion expiré. Revenez à l’accueil et réessayez.',403);
  loginAttemptToken=loginCookie;loginAttemptAdmin=f.get('mode')==='admin';loginAttemptReturn=safeReturn(pick(f,'return_to'));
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
   populationIdentifier=pick(f,'head',250);
   const code=normalizeMemberCode(pick(f,'code',256)),familyHead=normalizeFamilyHead(populationIdentifier),matricule=parseMatricule(populationIdentifier);
   assert(familyHead&&code,'Identifiants incorrects',401);
   // Both identifier methods share the family's existing cross-IP throttle.
   const target=matricule?await one('SELECT f.head FROM bk_members m JOIN bk_families f ON f.id=m.family_id WHERE m.id=?',matricule):null;
   const familyKey='login:family:'+await hmac(target?normalizeFamilyHead(target.head):matricule?'matricule:'+matricule:familyHead,env.CODE_PEPPER);
   await run('INSERT INTO bk_rate VALUES(?,?,1) ON CONFLICT(key) DO UPDATE SET attempts=CASE WHEN window=excluded.window THEN attempts+1 ELSE 1 END,window=excluded.window',familyKey,t);
   const familyRate=await one('SELECT attempts FROM bk_rate WHERE key=?',familyKey);
   assert(familyRate.attempts<=50,'Trop de tentatives. Réessayez dans 15 minutes.',429);
   const m=await one('SELECT m.id,f.head FROM bk_members m JOIN bk_families f ON f.id=m.family_id WHERE m.code_hash=? AND m.archived=0 AND f.archived=0',await hmac(code,env.CODE_PEPPER));
   assert(m&&(matricule?m.id===matricule:normalizeFamilyHead(m.head)===familyHead),'Identifiants incorrects',401);mid=m.id;
  }
  const remember=role==='admin'&&chk(f,'remember')===1,ttl=remember?7*86400:8*3600;
  const csrfToken=role==='admin'?(await adminSessionPrefix(env))+random():random();
  const tok=random();await run('INSERT INTO bk_sessions VALUES(?,?,?,?,?)',await digest(tok),role,mid,csrfToken,Date.now()+ttl*1000);
  if(s)await run('DELETE FROM bk_sessions WHERE token=?',s.token);
  await audit({role,member_id:mid},'Connexion','Session ouverte');
  return go((role==='population'&&safeReturn(pick(f,'return_to')))||'/'+role+'/dashboard',{'set-cookie':'bk_session='+tok+'; Path=/; HttpOnly; Secure; SameSite=Strict'+(remember?'; Max-Age='+ttl:'')});
 }
 if(path==='/logout'&&f){await run('DELETE FROM bk_sessions WHERE token=?',s.token);return go('/',{'set-cookie':'bk_session=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0'})}
 if(path==='/'){
  const returnTo=safeReturn(u.searchParams.get('retour'));
  if(s?.role==='population'&&returnTo)return go(returnTo);
  if(s?.role==='admin')return go('/admin/dashboard');
  if(s)return html(connectedHome(s));
  const admin=u.searchParams.get('connexion')==='admin';
  const loginCsrf=req.headers.get('cookie')?.match(/(?:^|;\s*)__Host-bk_login=([a-f0-9]{48})(?:;|$)/)?.[1]||random();
  let description='BOUAKRO, une communauté unie autour de sa mémoire, de ses traditions et de son développement.';
  try{description=await env.city_kv?.get('bk:public:description')||description}catch{}
  let chiefMessage='';
  try{chiefMessage=(await one('SELECT value FROM bk_settings WHERE key=?',chiefMessageKey))?.value||''}catch(e){console.error('Mot du chef :',e.message)}
  return html(page('Accueil',landing(admin,loginCsrf,description,Boolean(env.ADMIN_TOTP_SECRET),'','',returnTo,u.searchParams.has('connexion'),chiefMessage),'home'),200,{'set-cookie':'__Host-bk_login='+loginCsrf+'; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=1800'});
 }
 if(!f&&['/recuperation-admin','/recuperation-code'].includes(path)){
  const admin=path==='/recuperation-admin',title=admin?'Mot de passe oublié':'Code d’identification oublié';
  const recovery=admin?'<p>Le compte Super Administrateur est administré dans Cloudflare. Aucun mot de passe ne peut être envoyé ni affiché sur ce portail.</p><ol><li>Connectez-vous à votre compte Cloudflare autorisé.</li><li>Ouvrez Workers &amp; Pages, le projet Bouakro puis Paramètres → Variables et secrets.</li><li>Remplacez le secret ADMIN_PASSWORD par un nouveau mot de passe fort (16 caractères minimum), puis redéployez. Les anciennes sessions administratives seront invalidées.</li><li>Si vous avez perdu votre application d’authentification, faites renouveler ADMIN_TOTP_SECRET et reconfigurez-la.</li></ol><p>Si vous ne disposez pas de cet accès, contactez le responsable de la plateforme.</p>':'<p>Adressez-vous à la chefferie ou au responsable du registre villageois. Présentez votre identité et le nom complet de votre chef de famille. Après vérification, le Super Administrateur pourra générer un nouveau code depuis votre fiche individuelle.</p><p>Votre ancien code et vos sessions seront révoqués. Ne communiquez jamais votre code confidentiel à une tierce personne.</p>';
  return html(page(title,publicHeader(s,path)+'<main class="public-content">'+head(title)+card(recovery+'<div class="actions">'+btn(admin?'/?connexion=admin':'/?connexion=population','Retour à la connexion')+'</div>')+'</main>'));
 }
 if(path==='/vue-village'&&!f){
  const data=censusJSON((await one('SELECT value FROM bk_settings WHERE key=?','bk:village:overview'))?.value);
  const verified=await one("SELECT count(*) n FROM bk_members m WHERE m.archived=0 AND EXISTS(SELECT 1 FROM bk_census c WHERE c.member_id=m.id AND c.status='approved')");
  const families=await one('SELECT count(*) n FROM bk_families WHERE archived=0');
  const publicSections=villageFields.filter(([k])=>data[k]).map(([k,l])=>card('<h2>'+esc(l)+'</h2><p class="pre village-copy">'+esc(data[k])+'</p>')).join('');
  return html(page('Vue du village',publicHeader(s,path)+'<main class="public-content village-page">'+head('Vue du village de Bouakro')+'<div class="cards">'+card('<h3>Population recensée et validée</h3><div class="stat">'+verified.n+'</div>')+card('<h3>Familles enregistrées</h3><div class="stat">'+families.n+'</div>')+'</div>'+publicSections+(!publicSections?card('Les informations générales seront publiées par la chefferie.'):'')+'</main>'));
 }
 if(path==='/assistance'&&!f)return go(s?(s.role==='admin'?'/admin/solidarite':'/population/assistance'):'/?retour='+encodeURIComponent('/population/assistance'));
 if(['projets','evenements'].includes(parts[0])&&parts.length===2&&!f){
  assert(await one("SELECT id FROM bk_records WHERE module=? AND id=? AND public=1 AND member_id IS NULL AND archived=0",parts[0],parts[1]),'Publication introuvable',404);
  return go(s?'/'+s.role+'/'+parts[0]+'/'+parts[1]:'/?retour='+encodeURIComponent('/population/'+parts[0]+'/'+parts[1]));
 }
 if(publicMods.includes(parts[0])&&parts.length<=2&&!f){
  const rows=parts[1]?await all('SELECT * FROM bk_records WHERE module=? AND id=? AND public=1 AND member_id IS NULL AND archived=0',parts[0],parts[1]):await all('SELECT * FROM bk_records WHERE module=? AND public=1 AND member_id IS NULL AND archived=0 ORDER BY id DESC LIMIT 100',parts[0]);
  const publications=rows.map(r=>card('<h2>'+link('/'+r.module+'/'+r.id,r.title)+'</h2><p class="muted">'+esc(r.date+' '+r.location)+'</p><p class="pre">'+esc(['projets','evenements'].includes(r.module)?String(r.description||'').slice(0,180):r.description)+'</p>')).join('');
  if(parts[0]==='histoire'&&!parts[1]){
   const article=(await loadHistory()).data,hidden=await one('SELECT key FROM bk_settings WHERE key=?','bk:history:archived');
   return html(page(article.title,publicHeader(s,path)+'<main class="public-content history-page">'+(hidden?head('Histoire de Diabo'):historyArticle(article))+(rows.length?'<section class="history-publications" aria-label="Autres publications historiques"><h2>Autres publications historiques</h2>'+publications+'</section>':'')+'</main>'));
  }
  return html(page(modules[parts[0]][0],publicHeader(s,path)+'<main class="public-content">'+head(modules[parts[0]][0])+(publications||card('Aucune publication disponible.'))+'</main>'));
 }
 assert(s,'Connectez-vous pour accéder à cet espace.',401);
 const admin=s.role==='admin', base='/'+s.role, mod=parts[1], id=parts[2], sub=parts[3], q=(u.searchParams.get('q')||'').slice(0,150);
 const render=(title,body)=>html(shell(s,title,body,path));
 const getMember=async i=>{const m=await one('SELECT m.*,f.name family,f.head,f.archived family_archived FROM bk_members m JOIN bk_families f ON f.id=m.family_id WHERE m.id=? AND m.archived=0',i);assert(m,'Membre introuvable',404);return m};
 const relationTypes=async()=>{
  const custom=await all('SELECT * FROM bk_relation_types ORDER BY label');
  return [...baseTypes,...custom.flatMap(r=>[{code:r.code,category:'Autre',labels:[r.label,r.label,r.label],inverse:r.code+'_inverse'},{code:r.code+'_inverse',category:'Autre',labels:[r.inverse_label,r.inverse_label,r.inverse_label],inverse:r.code}])];
 };
 const hasCensus=async mid=>!!(await one("SELECT id FROM bk_census WHERE member_id=? AND status='approved' LIMIT 1",mid));
 const setting=async key=>(await one('SELECT value FROM bk_settings WHERE key=?',key))?.value;
 const setSetting=(key,value)=>sql('INSERT INTO bk_settings(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value',key,JSON.stringify(value));
 const profilePolicy=async mid=>{const own=await setting(profilePermissionKey(mid));const raw=own??await setting('bk:profile:permissions:default');let list=[];try{list=JSON.parse(raw||'[]')}catch{}return new Set(Array.isArray(list)?list.filter(x=>profileEligible.has(x)):[]);};
 const approvedProfile=async mid=>{
  const m=await getMember(mid),rows=await all("SELECT id,data,decisions,reviewed FROM bk_census WHERE member_id=? AND status='approved' AND NOT EXISTS(SELECT 1 FROM bk_settings WHERE key='bk:census:archive:'||bk_census.id) ORDER BY reviewed,created,id",mid);
  const data={};for(const r of rows){const d=censusJSON(r.data),dec=censusJSON(r.decisions);for(const [k,v] of Object.entries(d))if(dec[k]==='approved')data[k]=v;}
  Object.assign(data,censusJSON(await setting(profileChangesKey(mid))));
  const details=censusJSON((await one('SELECT data FROM bk_member_details WHERE member_id=?',mid))?.data);
  for(const [,k] of extendedFields)if(Object.prototype.hasOwnProperty.call(details,k))data[k]=details[k];
  for(const [,k] of memberFields)if(m[k]!==undefined)data[k]=m[k]??'';
  // Identité administrative et famille sont toujours lues dans le registre officiel.
  data.name=m.name;data.head=m.head;data.family_name=m.family;
  return {m,rows,data};
 };
 const profileStatements=async(mid,changed)=>{
  const changes={...censusJSON(await setting(profileChangesKey(mid))),...changed};
  const cols=memberFields.map(x=>x[1]).filter(k=>Object.hasOwn(changed,k)),extKeys=extendedFields.map(x=>x[1]).filter(k=>Object.hasOwn(changed,k));
  const statements=[setSetting(profileChangesKey(mid),changes)];
  if(cols.length)statements.push(sql('UPDATE bk_members SET '+cols.map(k=>k+'=?').join(',')+' WHERE id=?',...cols.map(k=>changed[k]),mid));
  if(extKeys.length){const old=censusJSON((await one('SELECT data FROM bk_member_details WHERE member_id=?',mid))?.data);for(const k of extKeys)old[k]=changed[k];statements.push(sql('INSERT INTO bk_member_details(member_id,data) VALUES(?,?) ON CONFLICT(member_id) DO UPDATE SET data=excluded.data',mid,JSON.stringify(old)));}
  return statements;
 };
 const allowed=async i=>{
  if(admin)return true;
  if(Number(i)===s.member_id&&await hasCensus(i))return true;
  if(!active(s))return false;
  if(Number(i)===s.member_id)return true;
  const r=await one("WITH RECURSIVE d(id) AS (SELECT ? UNION SELECT r.child FROM bk_relations r JOIN d ON r.parent=d.id WHERE r.kind='parent') SELECT m.id FROM bk_members m WHERE m.id=? AND m.archived=0 AND m.consent=1 AND (m.id IN (SELECT id FROM d) OR EXISTS(SELECT 1 FROM bk_relations WHERE kind='conjoint' AND ((parent=? AND child=m.id) OR (child=? AND parent=m.id))))",s.member_id,i,s.member_id,s.member_id);
  return !!r;
 };
 if(parts[0]==='media'){
  const m=await one('SELECT m.* FROM bk_media m LEFT JOIN bk_family_media fm ON fm.media_id=m.id LEFT JOIN bk_records r ON r.id=m.record_id WHERE m.id=? AND coalesce(fm.archived,0)=0 AND NOT EXISTS(SELECT 1 FROM bk_settings WHERE key=\'bk:media:archive:\'||m.id) AND (m.record_id IS NULL OR r.archived=0)',parts[1]);assert(m,'Fichier introuvable',404);
  const download=u.searchParams.get('download')==='1',view=u.searchParams.get('view')==='1';
  const ownApproved=!admin&&m.member_id===s.member_id&&!!await one("SELECT f.id FROM bk_census_files f JOIN bk_census c ON c.id=f.census_id WHERE f.id=? AND c.member_id=? AND c.status='approved' AND json_extract(c.decisions,'$.file_'||f.id)='approved' AND NOT EXISTS(SELECT 1 FROM bk_settings WHERE key='bk:census:archive:'||c.id)",m.id,s.member_id);
  assert(admin||ownApproved||(!m.record_id&&!download&&m.member_id&&m.shared&&await allowed(m.member_id)&&m.mime.startsWith('image/')),'Accès non autorisé',403);
  assert(env.city_r2,'R2 non configuré',503);const obj=await env.city_r2.get(m.id);assert(obj,'Fichier manquant',404);
  if(admin&&view&&!download&&!previewable(m))return render(m.title,head('Document joint')+card('<h2>'+esc(m.title)+'</h2>'+detail([['Nom du fichier',m.filename],['Format',fileType(m)],['Taille',fileSize(m.bytes)]])+'<p class="muted">Ce format nécessite une application compatible pour consulter son contenu. Téléchargez le fichier pour l’ouvrir dans Word ou LibreOffice.</p>'+btn('/media/'+m.id+'?download=1','Télécharger le document')));
  return new Response(obj.body,{headers:{...headers,'content-type':m.mime,'content-disposition':downloadDisposition(m,ownApproved||download||!previewable(m)||(m.mime==='application/pdf'&&!view))}});
 }
 assert(parts[0]===s.role,'Accès interdit',403);
 if(admin&&mod==='vue-village'){
  const data=censusJSON(await setting('bk:village:overview'));
  if(f){const next=Object.fromEntries(villageFields.map(([k])=>[k,pick(f,k,12000)]));await setSetting('bk:village:overview',next).run();await audit(s,'Modification vue du village','Présentation publique');return go(path)}
  const places=await all("SELECT r.id,r.title,r.module,r.location,json_extract(s.value,'$.gps') gps FROM bk_records r JOIN bk_settings s ON s.key='bk:register:meta:'||r.id WHERE r.archived=0 AND r.module IN ('quartiers','infrastructures','foncier') AND json_valid(s.value) AND coalesce(json_extract(s.value,'$.gps'),'')<>''");
  return render('Vue du village',head('Vue du village',btn('/vue-village','Voir la page publique')+print)+card('<p>Les informations saisies ici sont publiques. Ne publiez ni coordonnées individuelles ni détails confidentiels. Précisez la nature des limites décrites.</p>'+form(s,path,'<div class="formgrid">'+villageFields.map(([k,l])=>field(l,k,data[k],'textarea')).join('')+'</div>','Enregistrer et publier'))+card('<h2>Localisation des espaces enregistrés (privé)</h2>'+table(['Lieu','Registre','Coordonnées','Carte'],places.map(r=>[link('/admin/'+r.module+'/'+r.id,r.title),esc(modules[r.module]?.[0]),esc(r.gps),'<a target="_blank" rel="noopener noreferrer" href="https://www.openstreetmap.org/?mlat='+encodeURIComponent(r.gps.split(',')[0].trim())+'&amp;mlon='+encodeURIComponent((r.gps.split(',')[1]||'').trim())+'">Localiser</a>']))));
 }
 if(path==='/admin/parametres/permissions'||(admin&&mod==='population'&&id&&sub==='permissions')){
  assert(admin,'Accès réservé au Super Administrateur',403);
  const target=mod==='population'?await getMember(id):null,key=target?profilePermissionKey(target.id):'bk:profile:permissions:default';
  const inherit=target&&await setting(key)===undefined;
  const effective=target?await profilePolicy(target.id):new Set(JSON.parse(await setting(key)||'[]'));
  if(f){
   const requested=f.getAll('permission').map(String);assert(requested.every(x=>profileEligible.has(x)),'Permission invalide');
   if(target&&chk(f,'inherit'))await run('DELETE FROM bk_settings WHERE key=?',key);
   else await setSetting(key,[...new Set(requested)]).run();
   await audit(s,'Permissions de modification',target?target.id:'défaut');return go(path+'?saved=1');
  }
  const groups=profileGroups.map(([k,label,keys])=>'<section class="card profile-policy-group"><h2>'+esc(label)+'</h2>'+keys.map(key=>{const d=censusFields.find(x=>x[0]===key);return '<label class="profile-permission"><input name="permission" type="checkbox" value="'+esc(key)+'" '+(effective.has(key)?'checked':'')+'> '+esc(d?.[1]||key)+'</label>'}).join('')+'</section>').join('');
  return render('Permissions de modification',head(target?'Autorisations · '+target.name:'Autorisations par défaut',btn(target?'/admin/population/'+target.id:'/admin/parametres','Retour'))+(u.searchParams.get('saved')?'<div class="record-success">Permissions enregistrées.</div>':'')+'<p>Les champs cochés peuvent être modifiés par le membre. L’identité officielle, les pièces justificatives et la filiation restent contrôlées par la chefferie.</p>'+form(s,path,(target?card(checked('Appliquer les autorisations par défaut à ce membre','inherit',inherit)):'')+'<div class="profile-policy-grid">'+groups+'</div>','Enregistrer les permissions'));
 }
 if(admin&&mod==='rectifications'){
  if(id){
   const mid=Number(id);assert(Number.isInteger(mid)&&mid>0,'Membre invalide');const {m,data}=await approvedProfile(mid),r=censusJSON(await setting(profileRequestKey(mid)));assert(r.status,'Demande introuvable',404);
   if(f){assert(r.status==='pending','Demande déjà traitée',409);const action=pick(f,'action'),note=pick(f,'note',1000);assert(['approve','refuse'].includes(action),'Action invalide');if(action==='refuse')assert(note,'Indiquez le motif.');const changed=r.changes||{};if(action==='approve'){assert(Object.keys(changed).every(k=>sensitiveProfile.has(k)&&String(data[k]??'')===String(r.previous[k]??'')),'La fiche a changé depuis cette demande : rejetez la demande et invitez le membre à la renouveler.',409);}
    await db.batch([...(action==='approve'?await profileStatements(mid,changed):[]),setSetting(profileRequestKey(mid),{...r,status:action==='approve'?'approved':'refused',note,reviewed:new Date().toISOString()})]);await audit(s,'Rectification sensible '+action,mid);return go(path);
   }
   return render('Rectification sensible',head('Demande de rectification · '+m.name,btn('/admin/rectifications','Retour'))+card(detail([['Statut',r.status],['Date',r.date]])+table(['Champ','Valeur enregistrée','Valeur demandée'],Object.entries(r.changes||{}).map(([k,v])=>[esc(censusFields.find(x=>x[0]===k)?.[1]||k),esc(data[k]),esc(v)]))+(r.status==='pending'?form(s,path,field('Motif / observations','note','','textarea')+'<button name="action" value="approve">Valider</button><button name="action" value="refuse" class="danger">Rejeter</button>','Enregistrer la décision').replace('<button>Enregistrer la décision</button>',''):detail([['Motif',r.note],['Date de traitement',r.reviewed]]))));
  }
  const rows=await all("SELECT m.id,m.name,s.value FROM bk_settings s JOIN bk_members m ON s.key='bk:profile:request:'||m.id WHERE m.archived=0 ORDER BY m.name");
  return render('Rectifications',head('Demandes de rectification sensible')+card(table(['Personne','Date','Statut','Action'],rows.map(r=>{const d=censusJSON(r.value);return [esc(r.name),esc(d.date),esc(d.status==='pending'?'En attente':d.status==='approved'?'Validée':'Rejetée'),btn('/admin/rectifications/'+r.id,'Consulter')]}))));
 }
 if(path==='/population/mes-informations'||(admin&&mod==='population'&&id&&sub==='donnees-recensement')){
  assert((admin&&parts[0]==='admin')||(!admin&&path==='/population/mes-informations'),'Accès interdit',403);
  const mid=admin?Number(id):s.member_id,{m,rows,data}=await approvedProfile(mid);
  assert(!m.family_archived,'Famille archivée',403);
  if(!admin)assert(await hasCensus(mid),'Cette fiche ne provient pas encore d’un recensement validé. Contactez la chefferie.',403);
  const policy=admin?profileEligible:await profilePolicy(mid);
  if(f){
   const changes={...censusJSON(await setting(profileChangesKey(mid)))},changed={};
   for(const [k,l,t] of censusFields){
    if(!f.has(k))continue;
    assert(policy.has(k),'Modification non autorisée : '+l,403);
    const raw=String(f.get(k)||'').trim();if(raw===String(data[k]??''))continue;
    const value=readProfileValue(f,[k,l,t]);
    if(k==='residence')assert(value,'Le lieu de résidence est obligatoire.');
    if(value!==String(data[k]??'')){changes[k]=value;changed[k]=value;}
   }
   // Refuse injected official or unknown fields, rather than silently applying them.
   for(const k of f.keys())assert(['csrf'].includes(k)||policy.has(k),'Champ non autorisé',403);
   const pending={},immediate={};for(const [k,v] of Object.entries(changed)){(admin||!sensitiveProfile.has(k)?immediate:pending)[k]=v;}
   const ops=await profileStatements(mid,immediate);
   if(Object.keys(pending).length){const old=censusJSON(await setting(profileRequestKey(mid)));assert(old.status!=='pending','Une demande sensible est déjà en cours de vérification.',409);ops.push(setSetting(profileRequestKey(mid),{status:'pending',date:new Date().toISOString(),changes:pending,previous:Object.fromEntries(Object.keys(pending).map(k=>[k,data[k]??'']))}));}
   await db.batch(ops);await audit(s,'Actualisation des données personnelles',mid+' : '+Object.keys(immediate).join(', '));if(Object.keys(pending).length)await audit(s,'Demande de rectification sensible',mid);
   return go(path+'?saved=1'+(Object.keys(pending).length?'&review=1':''));
  }
  const sections=censusGroups.map(([title,defs])=>card('<h2>'+esc(title)+'</h2><div class="formgrid profile-data">'+defs.filter(d=>d[2]!=='file').map(d=>policy.has(d[0])?profileField(d,data[d[0]]??''):'<div class="profile-readonly"><strong>'+esc(d[1])+'</strong><p class="pre">'+esc(data[d[0]]||'Non renseigné')+'</p></div>').join('')+'</div>')).join('');
  const requestInfo=censusJSON(await setting(profileRequestKey(mid)));
  const ownFiles=await all("SELECT m.id,m.title,m.filename,m.bytes FROM bk_media m JOIN bk_census_files f ON f.id=m.id JOIN bk_census c ON c.id=f.census_id WHERE c.member_id=? AND m.member_id=? AND c.status='approved' AND json_extract(c.decisions,'$.file_'||f.id)='approved' AND NOT EXISTS(SELECT 1 FROM bk_settings WHERE key='bk:census:archive:'||c.id OR key='bk:media:archive:'||m.id)",mid,mid);
  const filesCard=card('<h2>Mes pièces justificatives validées</h2>'+table(['Nom','Taille','Action'],ownFiles.map(x=>[esc(x.title||x.filename),esc(fileSize(x.bytes)),btn('/media/'+x.id+'?download=1','Télécharger')])));
  return render('Données du recensement',head(admin?'Données du recensement · '+m.name:'Mes informations de recensement',btn(admin?'/admin/population/'+mid:'/population/dashboard','Retour'))+(u.searchParams.get('saved')?'<div class="record-success">'+(u.searchParams.get('review')?'Demande de modification sensible transmise pour validation.':'Vos modifications ont été enregistrées.')+'</div>':'')+(requestInfo.status?card('<h3>Dernière demande de rectification sensible</h3><p>'+esc(requestInfo.status==='pending'?'En attente de validation':requestInfo.status==='approved'?'Validée':'Rejetée')+'</p>'):'')+card(detail([['Nom complet',m.name],['Matricule',ref(mid)],['Famille',m.family],['Origine de la fiche',rows.length?'Recensement validé':'Dossier historique']])+(!admin?'<p>Seuls les champs autorisés par la chefferie sont modifiables.</p>':''))+(policy.size?form(s,path,sections,'Enregistrer les modifications'):sections)+filesCard);
 }
 if(admin&&mod==='gestion-media'&&id){
  const media=await one('SELECT * FROM bk_media WHERE id=?',id),censusFile=await one('SELECT * FROM bk_census_files WHERE id=?',id);
  assert(media||censusFile,'Document introuvable',404);
  const back=censusFile?'/admin/recensements/'+censusFile.census_id:media.member_id?'/admin/population/'+media.member_id:media.record_id?'/admin/'+((await one('SELECT module FROM bk_records WHERE id=?',media.record_id))?.module||'documents')+'/'+media.record_id:'/admin/documents';
  if(f){
   if(sub==='archive'){await setSetting('bk:media:archive:'+id,{date:new Date().toISOString()}).run();await audit(s,'Archivage document',id);return go(back);}
   assert(!sub,'Action inconnue');const title=pick(f,'title',260);assert(title,'Titre obligatoire');const ops=[];
   if(media)ops.push(sql('UPDATE bk_media SET title=? WHERE id=?',title,id));
   if(censusFile)ops.push(sql('UPDATE bk_census_files SET filename=? WHERE id=?',title,id));
   await db.batch(ops);await audit(s,'Modification document',id);return go(back);
  }
  return render('Gérer le document',head('Gérer le document',btn(back,'Retour'))+card(form(s,path,field('Titre / nom affiché','title',media?.title||censusFile.filename,'text',true),'Enregistrer')+form(s,path+'/archive','','Supprimer (corbeille)','data-confirm="Archiver le fichier sans supprimer sa copie de sauvegarde ?"')));
 }
 if(mod==='recensements'){
  assert(admin&&parts[0]==='admin','Accès réservé au Super Administrateur.',403);
  const root='/admin/recensements';
  const states=[['','Tous les dossiers'],...censusStates,['complement','À compléter']];
  const labelStatus=v=>censusStates.find(x=>x[0]===v)?.[1]||v;
  const pickDecision=(key,decisions)=>select('Décision','decision_'+key,censusStates,decisions[key]||'pending');
  const approvedData=(d,decisions)=>Object.fromEntries(Object.entries(d).filter(([k])=>decisions[k]==='approved'));
  const relationNames=(d)=>[['father',d.father,'parent','M',d.father_ref],['mother',d.mother,'parent','F',d.mother_ref],...String(d.spouses||'').split(/[\n;]/).map(n=>['spouses',n,'conjoint','']),...String(d.children||'').split(/[\n;]/).map(n=>['children',n,'enfant',''])].filter(x=>x[1]?.trim()).map(([key,n,k,sex,explicitRef])=>{const [name,inlineRef]=n.split('|');return {key,name:name.trim(),kind:k,sex,matricule:explicitRef||inlineRef?.trim()||''};});
  // Exact unique match within the validated family; cross-family requires a verified name + matricule or reciprocal approved declaration.
  const reconcile=async(familyId,apply=false,onlyId=null)=>{
   const allMembers=await all('SELECT m.id,m.name,m.birth,m.sex,m.family_id FROM bk_members m JOIN bk_families f ON f.id=m.family_id WHERE m.archived=0 AND f.archived=0');
   const members=allMembers.filter(m=>m.family_id===familyId);
   const allDossiers=await all("SELECT id,member_id,data,decisions,family_id FROM bk_census WHERE status='approved' AND NOT EXISTS(SELECT 1 FROM bk_settings WHERE key='bk:census:archive:'||bk_census.id) ORDER BY created,id");
   const dossiers=allDossiers.filter(x=>x.family_id===familyId);
   const declarationsByMember=new Map();
   for(const r of allDossiers){const list=declarationsByMember.get(r.member_id)||[];list.push(...relationNames(approvedData(censusJSON(r.data),censusJSON(r.decisions))));declarationsByMember.set(r.member_id,list);}
   const edges=await all("SELECT r.parent,r.child,r.kind,m.sex FROM bk_relations r JOIN bk_members m ON m.id=r.parent");
   const messages=[];
   for(const dossier of dossiers){
    if(onlyId&&dossier.id!==onlyId)continue;
    const source=members.find(m=>m.id===dossier.member_id);if(!source)continue;
    const processed=new Set();
    for(const declaration of relationNames(approvedData(censusJSON(dossier.data),censusJSON(dossier.decisions)))){
     const {name,kind,sex,matricule}=declaration, signature=kind+'|'+censusName(name)+'|'+matricule;if(processed.has(signature))continue;processed.add(signature);
     let matches=members.filter(m=>censusName(m.name)===censusName(name));
     let msg='À vérifier : membre non trouvé dans cette famille.';
     if(matricule){
      const mid=parseMatricule(matricule);matches=allMembers.filter(m=>m.id===mid&&censusName(m.name)===censusName(name));
      if(!matches.length)msg='À vérifier : matricule et nom ne correspondent pas.';
     }else if(!matches.length){
      const global=allMembers.filter(m=>censusName(m.name)===censusName(name));
      if(global.length>1)msg='À vérifier : homonymes dans plusieurs familles.';
      if(global.length===1){
       const opposite=kind==='conjoint'?'conjoint':kind==='parent'?'enfant':'parent';
       const reciprocal=(declarationsByMember.get(global[0].id)||[]).some(x=>x.kind===opposite&&censusName(x.name)===censusName(source.name)&&(x.matricule?parseMatricule(x.matricule)===source.id:allMembers.filter(m=>censusName(m.name)===censusName(source.name)).length===1));
       if(reciprocal)matches=global;else msg='À vérifier : autre famille, confirmation réciproque ou matricule nécessaire.';
      }
     }
     if(matches.length>1)msg='À vérifier : plusieurs homonymes.';
     if(matches.length===1&&matches[0].id===source.id)msg='À vérifier : la personne se désigne elle-même.';
     if(matches.length===1&&matches[0].id!==source.id){
      const target=matches[0],a=kind==='parent'?target:kind==='enfant'?source:source.id<target.id?source:target,b=kind==='parent'?source:kind==='enfant'?target:source.id<target.id?target:source;
      const core=kind==='conjoint'?'conjoint':'parent';
      const targetSex=sexIndex(target.sex),slot=sexIndex(a.sex);
      const same=edges.some(e=>e.parent===a.id&&e.child===b.id&&e.kind===core);
      const reversed=edges.some(e=>e.parent===b.id&&e.child===a.id&&e.kind===core);
      if(same||(core==='conjoint'&&reversed))msg='Lien enregistré.';
      else if(sex&&targetSex!==2&&targetSex!==(sex==='M'?0:1))msg='À vérifier : sexe incompatible.';
      else if(core==='parent'&&a.birth&&b.birth&&a.birth>=b.birth)msg='À vérifier : dates de naissance incompatibles.';
      else if(core==='parent'&&slot!==2&&edges.some(e=>e.kind==='parent'&&e.child===b.id&&e.parent!==a.id&&sexIndex(e.sex)===slot))msg='À vérifier : lien parental existant incompatible.';
      else if(!apply)msg='Correspondance unique à rapprocher.';
      else try{
       await db.batch([sql('INSERT OR IGNORE INTO bk_relations(parent,child,kind) VALUES(?,?,?)',a.id,b.id,core),sql('INSERT OR IGNORE INTO bk_relation_details(parent,child,kind,type,nature,notes) VALUES(?,?,?,?,?,?)',a.id,b.id,core,core==='parent'?'parent':'conjoint',core==='parent'?'biologique':'','Déclaration de recensement validée')]);
       edges.push({parent:a.id,child:b.id,kind:core,sex:a.sex});msg='Lien enregistré.';
      }catch{msg='À vérifier : conflit ou cycle de filiation.';}
     }
     messages.push([dossier.id,name,kind==='parent'?'Parent':kind==='enfant'?'Enfant':'Conjoint(e)',msg]);
    }
   }
   // A grandparent declaration must support the correct intermediate parent.
   // Never attach a grandparent directly as the child's biological parent.
   const grandKeys=[['paternal_grandfather','father','M','Grand-père paternel'],['paternal_grandmother','father','F','Grand-mère paternelle'],['maternal_grandfather','mother','M','Grand-père maternel'],['maternal_grandmother','mother','F','Grand-mère maternelle']];
   for(const dossier of dossiers){
    if(onlyId&&dossier.id!==onlyId)continue;
    const source=members.find(m=>m.id===dossier.member_id);if(!source)continue;
    const d=approvedData(censusJSON(dossier.data),censusJSON(dossier.decisions));
    for(const [key,parentKey,sex,label] of grandKeys){
     if(!d[key])continue;
     let msg='À vérifier : parent intermédiaire non identifié ou non relié.';
     const parents=allMembers.filter(m=>d[parentKey]&&censusName(m.name)===censusName(d[parentKey])&&edges.some(e=>e.kind==='parent'&&e.parent===m.id&&e.child===source.id));
     if(parents.length===1){
      const p=parents[0],matches=allMembers.filter(m=>m.family_id===p.family_id&&censusName(m.name)===censusName(d[key]));
      msg='À vérifier : grand-parent absent ou homonyme dans la famille du parent.';
      if(matches.length===1){
       const g=matches[0],sx=sexIndex(g.sex),expected=sex==='M'?0:1;
       const same=edges.some(e=>e.kind==='parent'&&e.parent===g.id&&e.child===p.id);
       if(g.id===source.id||g.id===p.id)msg='À vérifier : lien incohérent.';
       else if(sx!==2&&sx!==expected)msg='À vérifier : sexe incompatible.';
       else if(g.birth&&p.birth&&g.birth>=p.birth)msg='À vérifier : dates de naissance incompatibles.';
       else if(same)msg='Lien enregistré par le parent intermédiaire.';
       else if(edges.some(e=>e.kind==='parent'&&e.child===p.id&&e.parent!==g.id&&sexIndex(e.sex)===expected))msg='À vérifier : un parent de ce type est déjà enregistré.';
       else if(!apply)msg='Correspondance unique à rapprocher par le parent.';
       else try{
        await db.batch([sql('INSERT OR IGNORE INTO bk_relations(parent,child,kind) VALUES(?,?,?)',g.id,p.id,'parent'),sql('INSERT OR IGNORE INTO bk_relation_details(parent,child,kind,type,nature,notes) VALUES(?,?,?,?,?,?)',g.id,p.id,'parent','parent','biologique','Ascendance déclarée et validée au recensement')]);
        edges.push({parent:g.id,child:p.id,kind:'parent',sex:g.sex});msg='Lien enregistré par le parent intermédiaire.';
       }catch{msg='À vérifier : conflit ou cycle de filiation.';}
      }
     }
     messages.push([dossier.id,d[key],label,msg]);
    }
   }
   return messages;
  };
  if(!id){
   assert(!f,'Action invalide');
   const filter=u.searchParams.get('status')||'', needle=q.trim().toLowerCase(), p=Math.max(1,Math.min(100000,Number(u.searchParams.get('page'))||1));
   assert(states.some(([v])=>v===filter),'Filtre invalide');
   const rows=await all("SELECT id,name,head,status,created,member_id,EXISTS(SELECT 1 FROM bk_settings WHERE key='bk:census:complement:'||bk_census.id) complement FROM bk_census WHERE NOT EXISTS(SELECT 1 FROM bk_settings WHERE key='bk:census:archive:'||bk_census.id) AND (?='' OR status=? OR (?='complement' AND status='pending' AND EXISTS(SELECT 1 FROM bk_settings WHERE key='bk:census:complement:'||bk_census.id))) AND (lower(name) LIKE ? OR lower(head) LIKE ? OR id LIKE ? OR lower('REC-'||substr(id,1,12)) LIKE ?) ORDER BY created DESC,id DESC LIMIT 51 OFFSET ?",filter,filter,filter,'%'+needle+'%','%'+needle+'%','%'+needle+'%','%'+needle+'%', (p-1)*50);
   const counts=await all("SELECT status,COUNT(*) n FROM bk_census WHERE NOT EXISTS(SELECT 1 FROM bk_settings WHERE key='bk:census:archive:'||bk_census.id) GROUP BY status");
   const pg=n=>root+'?'+new URLSearchParams({status:filter,q,page:String(n)});
   return render('Recensements',head('Recensements de la population',btn('/recensement','Formulaire public'))+'<div class="cards">'+censusStates.map(([k,l])=>'<a class="card dashboard-stat" href="'+root+'?status='+k+'"><div class="muted">'+esc(l)+'</div><div class="stat">'+(counts.find(x=>x.status===k)?.n||0)+'</div></a>').join('')+'</div>'+card('<form method="get" class="search">'+field('Nom, chef de famille ou référence','q',q)+select('Statut','status',states,filter)+'<button>Rechercher</button></form>'+table(['Référence','Personne','Chef de famille déclaré','Date','Statut','Action'],rows.slice(0,50).map(r=>[esc(censusRef(r.id)),esc(r.name),esc(r.head),esc(r.created),esc(r.status==='pending'&&r.complement?'À compléter':labelStatus(r.status)),btn(root+'/'+r.id,'Consulter')]))+'<div class="actions">'+(p>1?btn(pg(p-1),'Précédent'):'')+(rows.length>50?btn(pg(p+1),'Suivant'):'')+'</div>'));
  }
  assert(/^[a-f0-9]{64}$/.test(id),'Dossier introuvable',404);
  const dossier=await one('SELECT * FROM bk_census WHERE id=?',id);assert(dossier&&!await setting(censusArchivePrefix+id),'Dossier introuvable ou archivé',404);
  const docs=await all('SELECT * FROM bk_census_files WHERE census_id=? AND NOT EXISTS(SELECT 1 FROM bk_settings WHERE key=\'bk:media:archive:\'||bk_census_files.id) ORDER BY filename,id',id);
  const data=censusJSON(dossier.data), previous=censusJSON(dossier.decisions), pathD=root+'/'+id;
  if(sub==='archive'){
   assert(f,'Action invalide',405);
   await setSetting(censusArchivePrefix+id,{date:new Date().toISOString(),name:dossier.name}).run();await audit(s,'Archivage recensement',id);return go(root);
  }
  if(sub==='modifier'){
   const defs=censusReviewFields(data),pending=dossier.status==='pending';
   if(f){
    const next={...data},decisions={...previous},changed={};
    for(const def of defs){
     const [k,l,t]=def;if(!f.has(k))continue;const raw=String(f.get(k)||'').trim();
     if(raw===String(data[k]||''))continue;
     const val=readProfileValue(f,def);changed[k]=val;
     if(val){next[k]=val;decisions[k]=pending?'pending':dossier.status==='approved'?'approved':'refused';}else{delete next[k];delete decisions[k];}
    }
    assert(censusFullName(next)&&next.head,'Nom complet et chef de famille obligatoires.');
    assert(!next.birth||next.birth<=new Date().toISOString().slice(0,10),'Date de naissance future.');
    assert(!next.identity_issue||!next.identity_expiry||next.identity_issue<=next.identity_expiry,'Dates de pièce d’identité incohérentes.');
    const statements=[sql('INSERT OR IGNORE INTO bk_settings(key,value) VALUES(?,?)','bk:census:original:'+id,JSON.stringify({data,decisions:previous})),sql('UPDATE bk_census SET name=?,head=?,data=?,decisions=? WHERE id=?',censusFullName(next),next.head,JSON.stringify(next),JSON.stringify(decisions),id)];
    if(dossier.status==='approved'&&dossier.member_id){
     const mid=dossier.member_id,updates={...changed};
     if(['surname','given_names','name'].some(k=>k in changed))updates.name=censusFullName(next);
     const cols=memberFields.map(x=>x[1]).filter(k=>k in updates&&!['death','burial'].includes(k));
     if(cols.length)statements.push(sql('UPDATE bk_members SET '+cols.map(k=>k+'=?').join(',')+' WHERE id=?',...cols.map(k=>updates[k]),mid));
     const extra=censusJSON((await one('SELECT data FROM bk_member_details WHERE member_id=?',mid))?.data);
     const ext=extendedFields.map(x=>x[1]).filter(k=>k in changed);
     if(ext.length){for(const k of ext)extra[k]=changed[k];statements.push(sql('INSERT INTO bk_member_details(member_id,data) VALUES(?,?) ON CONFLICT(member_id) DO UPDATE SET data=excluded.data',mid,JSON.stringify(extra)));}
     // A correction takes precedence over an earlier member update. Family assignment and links are handled separately.
     const overlay=censusJSON(await setting(profileChangesKey(mid)));for(const k of Object.keys(changed))delete overlay[k];statements.push(setSetting(profileChangesKey(mid),overlay));
    }
    await db.batch(statements);await audit(s,'Rectification recensement',id+' : '+Object.keys(changed).join(', '));return go(pathD);
   }
   const inputs=censusReviewGroups(data).map(([title,defs])=>card('<h2>'+esc(title)+'</h2><div class="formgrid">'+defs.map(def=>profileField(def,data[def[0]]||'')).join('')+'</div>')).join('');
   return render('Rectifier le recensement',head('Rectifier '+censusFullName(data),btn(pathD,'Retour'))+card('<p>Les corrections d’un dossier validé sont reportées dans les champs correspondants de la fiche. Les liens de parenté et le rattachement à la famille se corrigent séparément depuis Population et Généalogie. L’original est conservé.</p>')+form(s,path,inputs,'Enregistrer les corrections'));
  }
  if(sub==='document'){
   assert(!f&&parts.length===5,'Action invalide');
   const m=docs.find(x=>x.id===parts[4]);assert(m,'Document introuvable',404);
   assert(env.city_r2,'R2 non configuré',503);const obj=await env.city_r2.get(m.id);assert(obj,'Document indisponible',404);
   // Force untrusted uploads to be downloaded, not executed/rendered in the origin.
   return new Response(obj.body,{headers:{...headers,'content-type':'application/octet-stream','content-disposition':downloadDisposition(m,true)}});
  }
  assert(!sub,'Page introuvable',404);
  const families=await all('SELECT id,name,head FROM bk_families WHERE archived=0 ORDER BY name');
  const suggested=families.filter(x=>censusName(x.head)===censusName(data.head));
  const suggestedFamily=suggested.length===1?suggested[0]:suggested.filter(x=>data.family_name&&censusName(x.name)===censusName(data.family_name)).length===1?suggested.find(x=>censusName(x.name)===censusName(data.family_name)):null;
  const candidates=(await all('SELECT m.id,m.name,m.birth,m.family_id,f.name family FROM bk_members m JOIN bk_families f ON f.id=m.family_id WHERE m.archived=0 AND f.archived=0')).filter(m=>censusName(m.name)===censusName(censusFullName(data)));
  if(f){
   const action=pick(f,'action');
   if(action==='reconcile'){assert(dossier.status==='approved','Le dossier doit être intégré.');await reconcile(dossier.family_id,true);await audit(s,'Rapprochement recensement',id);return go(pathD);}
   assert(dossier.status==='pending','Ce dossier a déjà été traité.',409);
   const decisions={};
   for(const k of [...Object.keys(data),...docs.map(m=>'file_'+m.id)]){
    const v=pick(f,'decision_'+k)||previous[k]||'pending';assert(censusStates.some(([x])=>x===v),'Décision invalide');decisions[k]=v;
   }
   const note=pick(f,'note',4000);
   if(action==='complement'){assert(note,'Indiquez le motif du complément.');await db.batch([sql("UPDATE bk_census SET decisions=?,note=? WHERE id=? AND status='pending'",JSON.stringify(decisions),note,id),setSetting('bk:census:complement:'+id,{date:new Date().toISOString()})]);await audit(s,'Complément demandé',id);return go(pathD);}
   if(action==='save'){await run("UPDATE bk_census SET decisions=?,note=? WHERE id=? AND status='pending'",JSON.stringify(decisions),note,id);await audit(s,'Contrôle recensement',id);return go(pathD);}
   if(action==='refuse'){
    assert(note,'Indiquez le motif du rejet.');
    const rejected=Object.fromEntries(Object.keys(decisions).map(k=>[k,'refused']));
    const r=await run("UPDATE bk_census SET decisions=?,note=?,status='refused',reviewed=CURRENT_TIMESTAMP WHERE id=? AND status='pending'",JSON.stringify(rejected),note,id);assert(r.meta.changes===1,'Dossier déjà traité',409);await audit(s,'Recensement rejeté',id);return go(pathD);
   }
   assert(action==='approve','Action invalide');
   assert(Object.values(decisions).every(v=>v!=='pending'),'Validez ou rejetez chaque information et chaque document avant l’intégration.');
   const d=approvedData(data,decisions);assert(censusFullName(d)&&d.head,'Le nom de famille, les prénoms (ou le nom complet historique) et le chef de famille doivent être validés.');d.name=censusFullName(d);
   const familyChoice=pick(f,'family_choice'), existingChoice=pick(f,'member_choice');
   const newFamily=familyChoice==='new', chosen=newFamily?null:families.find(x=>String(x.id)===familyChoice);
   assert(newFamily||chosen,'Sélectionnez la famille de rattachement.');
   assert(!newFamily||suggested.length===0,'Une famille avec ce chef existe déjà. Sélectionnez-la ou corrigez la déclaration avant intégration.');
   const newMember=existingChoice==='new', existing=newMember?null:candidates.find(x=>String(x.id)===existingChoice);
   assert(newMember||existing,'Sélectionnez un membre existant ou la création d’un nouveau membre.');
   assert(!existing||chosen&&existing.family_id===chosen.id,'Ce membre n’appartient pas à la famille sélectionnée.');
   assert(!newMember||!chosen||!d.birth||!candidates.some(m=>m.family_id===chosen.id&&m.birth===d.birth),'Un membre de même nom et date de naissance existe dans cette famille. Sélectionnez sa fiche.');
   const familyName=d.family_name||'Famille '+d.head;
   const simple=Object.fromEntries(memberFields.filter(([l,k])=>k!=='death'&&k!=='burial'&&d[k]).map(([l,k])=>[k,d[k]]));
   const extras=Object.fromEntries(extendedFields.filter(([l,k])=>d[k]).map(([l,k])=>[k,d[k]]));
   // Persist the entire approved declaration in the dossier; only matching official fields populate member profile.
   const oldExtra=existing?censusJSON((await one('SELECT data FROM bk_member_details WHERE member_id=?',existing.id))?.data):{};
   const memberLookup=newMember?'(SELECT id FROM bk_members WHERE code_hash=?)':'?';
   const applyImport=async(hash)=>{
    const memberParam=newMember?hash:existing.id;
    const statements=[sql('INSERT INTO bk_census_imports(census_id) VALUES(?)',id)];
    if(newFamily){
     statements.push(sql('INSERT INTO bk_families(name,head,neighborhood) SELECT ?,?,? WHERE NOT EXISTS(SELECT 1 FROM bk_families WHERE name=? AND head=? AND archived=0)',familyName,d.head,d.neighborhood||'',familyName,d.head));
     statements.push(sql('UPDATE bk_census SET family_id=(SELECT id FROM bk_families WHERE name=? AND head=? AND archived=0 ORDER BY id LIMIT 1) WHERE id=?',familyName,d.head,id));
    }else statements.push(sql('UPDATE bk_census SET family_id=? WHERE id=?',chosen.id,id));
    if(newMember){
     const cols=Object.keys(simple);
     statements.push(sql('INSERT INTO bk_members(family_id,'+cols.join(',')+',status,consent,code_hash) SELECT family_id,'+cols.map(()=>'?').join(',')+",'Vivant',?,? FROM bk_census WHERE id=?",...Object.values(simple),chk(f,'family_consent'),hash,id));
    }else {
     const cols=Object.keys(simple);statements.push(sql('UPDATE bk_members SET '+cols.map(k=>k+'=?').join(',')+' WHERE id=?',...Object.values(simple),existing.id));
    }
    statements.push(sql('UPDATE bk_census SET member_id='+memberLookup+",status='approved',decisions=?,note=?,reviewed=CURRENT_TIMESTAMP WHERE id=? AND status='pending'",memberParam,JSON.stringify(decisions),note,id));
    statements.push(sql('INSERT INTO bk_member_details(member_id,data) SELECT member_id,? FROM bk_census WHERE id=? ON CONFLICT(member_id) DO UPDATE SET data=excluded.data',JSON.stringify({...oldExtra,...extras}),id));
    for(const m of docs.filter(x=>decisions['file_'+x.id]==='approved'))statements.push(sql('INSERT INTO bk_media(id,member_id,title,filename,mime,bytes,shared) SELECT ?,member_id,?,?,?,?,0 FROM bk_census WHERE id=?',m.id,(m.kind==='portrait'?'Portrait recensement : ':'Justificatif recensement : ')+m.filename,m.filename,m.mime,m.bytes,id));
    // The import marker makes the transaction single-use. All D1 batch statements succeed or roll back.
    return db.batch(statements);
   };
   let code=null;
   if(newMember){const result=await issueMemberCode(applyImport);code=result.code;}else await applyImport(null);
   const imported=await one('SELECT member_id,family_id FROM bk_census WHERE id=?',id);
   await audit(s,'Recensement intégré',id+' / '+imported.member_id);
   let warning='';try{await reconcile(imported.family_id,true);}catch{warning='<div class="alert">Fiche intégrée, mais certains liens nécessitent un rapprochement manuel.</div>';}
   if(code){const m=await getMember(imported.member_id);return render('Recensement intégré',head('Recensement validé et intégré')+warning+credentialCard(code,m,'/admin/population/'+m.id)+btn(pathD,'Retour au dossier'));}
   return go(pathD);
  }
  const pending=dossier.status==='pending';
  const rows=censusReviewGroups(data).map(([title,fields])=>{const filled=fields.filter(([k])=>data[k]);return filled.length?'<section class="census-review-section"><h2>'+esc(title)+'</h2>'+table(['Information','Déclaration','Décision'],filled.map(([k,l])=>[esc(l),'<div class="pre">'+esc(data[k])+(k==='birth'?'<small> · Âge calculé : '+esc(age(data.birth))+'</small>':'')+'</div>',pending?pickDecision(k,previous):esc(labelStatus(previous[k]||'pending'))]))+'</section>':''}).join('');
  const attachments='<section class="census-review-section"><h2>Documents transmis</h2>'+table(['Fichier','Taille','Document','Décision'],docs.map(m=>[esc((m.kind==='portrait'?'Portrait : ':'')+m.filename),esc(fileSize(m.bytes)),btn(pathD+'/document/'+m.id,'Ouvrir / télécharger')+btn('/admin/gestion-media/'+m.id,'Gérer'),pending?pickDecision('file_'+m.id,previous):esc(labelStatus(previous['file_'+m.id]||'pending'))]))+'</section>';
  let body=head('Recensement · '+censusRef(id),btn(root,'Tous les dossiers')+btn(pathD+'/modifier','Modifier la déclaration')+print)+card('<h2>'+esc(censusFullName(data))+'</h2>'+detail([['Chef déclaré',data.head],['Statut',dossier.status==='pending'&&await setting('bk:census:complement:'+id)?'À compléter':labelStatus(dossier.status)],['Déposé le',dossier.created],['Traité le',dossier.reviewed]])+(dossier.member_id?btn('/admin/population/'+dossier.member_id,'Fiche du membre')+btn('/admin/familles/'+dossier.family_id,'Famille rattachée'):''));
  if(pending){
   const autoMember=suggestedFamily&&data.birth?candidates.filter(m=>m.family_id===suggestedFamily.id&&m.birth===data.birth):[];
   body+=card('<form method="post" action="'+pathD+'" class="census-review"><input type="hidden" name="csrf" value="'+esc(s.csrf)+'"><div class="actions census-review-tools"><button type="button" class="secondary" data-census-decision="approved">Tout valider</button><button type="button" class="secondary" data-census-decision="refused">Tout rejeter</button><button type="button" class="secondary" data-census-decision="pending">Tout remettre à vérifier</button></div>'+rows+attachments+'<section class="census-review-section"><h2>Rattachement familial proposé</h2><p>'+esc(suggestedFamily?'Correspondance détectée : '+suggestedFamily.name+' — '+suggestedFamily.head:suggested.length?'Plusieurs familles possibles : choisissez après vérification.':'Aucune famille correspondante : vous pouvez créer une nouvelle famille.')+'</p>'+select('Famille à rattacher','family_choice',[['','Choisir une famille'],...families.map(x=>[x.id,x.name+' — '+x.head]),['new','Créer une nouvelle famille']],suggestedFamily?.id||(!suggested.length?'new':''))+select('Fiche individuelle','member_choice',[['','Choisir après vérification'],...candidates.map(x=>[x.id,x.name+' · '+(x.birth||'Date inconnue')+' · '+x.family+' · '+ref(x.id)]),['new','Créer un nouveau membre']],autoMember.length===1?autoMember[0].id:candidates.length?'':'new')+'<p class="muted">Les liens déclarés et validés sont rapprochés sur les noms complets uniques. Entre familles, le matricule concordant ou une déclaration réciproque validée est exigé. Les homonymes et conflits restent à vérifier. Les grands-parents sont rapprochés uniquement par le parent intermédiaire vérifié.</p>'+field('Note administrative / motif du rejet','note',dossier.note,'textarea')+'<div class="actions"><button name="action" value="save" class="secondary">Enregistrer les décisions</button>'+checked('Autoriser la consultation familiale (consentement vérifié)','family_consent',0)+'<button name="action" value="complement" class="secondary">Demander un complément</button><button name="action" value="approve" data-confirm="Intégrer définitivement les données approuvées au registre ?">Valider et intégrer</button><button name="action" value="refuse" class="danger" data-confirm="Rejeter définitivement tout ce dossier ?">Rejeter le dossier</button></div></section></form>');
  }else{
   body+=card(rows+attachments+detail([['Note administrative',dossier.note]]));
   if(dossier.status==='approved'){
    const messages=await reconcile(dossier.family_id,false,id);
    body+=card('<h2>Rapprochement des liens familiaux</h2>'+table(['Nom déclaré','Lien','Résultat'],messages.map(([,n,k,m])=>[esc(n),esc(k),esc(m)]))+form(s,pathD,'<input type="hidden" name="action" value="reconcile">','Relancer le rapprochement'));
   }
  }
  return render('Dossier de recensement',body+card(form(s,pathD+'/archive','<p>Retirer ce dossier de la liste et du suivi public. La fiche membre déjà intégrée demeure au registre.</p>','Supprimer (corbeille)','data-confirm="Archiver ce dossier de recensement ?"')));
 }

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
   const verifiedWhere="m.archived=0 AND EXISTS(SELECT 1 FROM bk_census c WHERE c.member_id=m.id AND c.status='approved')";
   const statDefs=[['Population validée','population?origine=recensement', "SELECT count(*) total FROM bk_members m WHERE "+verifiedWhere],['Hommes','population?sexe=Masculin',"SELECT count(*) total FROM bk_members m WHERE "+verifiedWhere+" AND lower(m.sex) IN ('m','homme','masculin')"],['Femmes','population?sexe=Féminin',"SELECT count(*) total FROM bk_members m WHERE "+verifiedWhere+" AND lower(m.sex) IN ('f','femme','féminin','feminin')"],...[[0,4],[5,17],[18,49],[50,130]].map(([lo,hi])=>[lo===50?'50 ans et +':lo+'–'+hi+' ans','population?age_min='+lo+'&age_max='+hi,"SELECT count(*) total FROM bk_members m WHERE "+verifiedWhere+" AND m.status<>'Décédé' AND m.birth<>'' AND "+officialAge+" BETWEEN "+lo+" AND "+hi]),['Ménages','menages',"SELECT count(*) total FROM bk_records WHERE module='menages' AND archived=0"],['Quartiers','quartiers',"SELECT count(*) total FROM bk_records WHERE module='quartiers' AND archived=0"],['Recensements à traiter','recensements?status=pending',"SELECT count(*) total FROM bk_census c WHERE status='pending' AND NOT EXISTS(SELECT 1 FROM bk_settings WHERE key='bk:census:archive:'||c.id)"],['Associations','associations',"SELECT count(*) total FROM bk_records WHERE module='associations' AND archived=0"],['Projets en cours','projets',"SELECT count(*) total FROM bk_records WHERE module='projets' AND archived=0 AND status='En cours'"],['Décédés','population?statut=Décédé',"SELECT count(*) total FROM bk_members m WHERE "+verifiedWhere+" AND m.status='Décédé'"],['Mariages enregistrés','faits?q=mariage',"SELECT count(*) total FROM bk_records WHERE module='faits' AND archived=0 AND lower(category)='mariage'"],['Naissances enregistrées','faits?q=naissance',"SELECT count(*) total FROM bk_records WHERE module='faits' AND archived=0 AND lower(category)='naissance'"]];
   const extra=await Promise.all(statDefs.map(async([label,route,sqlText])=>{try{const n=(await one(sqlText)).total;return {label,route,n};}catch{return {label,route,n:null};}}));
   const extraTiles=extra.map(x=>'<a class="card dashboard-stat" href="/admin/'+esc(x.route)+'"><div class="muted">'+esc(x.label)+'</div><div class="stat">'+(x.n===null?'Indisponible':esc(x.n))+'</div><small>Consulter →</small></a>').join('');
   const distributions=await all("SELECT CASE WHEN trim(m.profession)='' THEN 'Non renseigné' ELSE m.profession END libelle,count(*) n FROM bk_members m WHERE "+verifiedWhere+" GROUP BY 1 ORDER BY n DESC LIMIT 12");
   const school=await all("SELECT CASE WHEN trim(m.education)='' THEN 'Non renseigné' ELSE m.education END libelle,count(*) n FROM bk_members m WHERE "+verifiedWhere+" GROUP BY 1 ORDER BY n DESC LIMIT 12");
   const chart=(title,rows)=>card('<h2>'+esc(title)+'</h2>'+rows.map(r=>'<div class="stat-bar"><span>'+esc(r.libelle)+'</span><progress value="'+r.n+'" max="'+Math.max(1,...rows.map(x=>x.n))+'"></progress><strong>'+r.n+'</strong></div>').join('')+(!rows.length?'<p>Aucune donnée validée</p>':''));
   const due=await one("SELECT coalesce(sum(max(0,c.target-coalesce((SELECT sum(p.amount) FROM bk_payments p WHERE p.campaign_id=c.id AND p.status='confirmed'),0))),0) n FROM bk_campaigns c WHERE c.open=1");
   return render('Tableau de bord','<div class="admin-dashboard-v1420"><header class="admin-dashboard-welcome"><p class="portal-kicker">Espace administratif</p><h1>Bienvenue, Super Administrateur</h1></header><section class="connected-home-services admin-dashboard-services" aria-labelledby="dashboard-services-title"><h2 id="dashboard-services-title" class="portal-group-title">Services et informations du village</h2>'+serviceTiles(villageShortcuts(true))+'</section>'+notice+'<section class="admin-dashboard-finances" aria-label="Indicateurs financiers">'+finances+card('<h3>Objectifs de collecte restant à atteindre</h3><div class="price">'+cash(due.n)+'</div>'+btn('/admin/cotisations','Voir les cotisations'))+'</section><section class="admin-dashboard-charts" aria-label="Statistiques des recensés validés">'+chart('Profession (recensés validés)',distributions)+chart('Niveau d’études (recensés validés)',school)+'</section>'+card('<h2>Accès rapides</h2><div class="actions">'+btn('/admin/recensements','Recensements à contrôler')+btn('/admin/familles','Familles')+btn('/admin/population','Population')+btn('/admin/cotisations','Cotisations Wave')+btn('/admin/paiements','Paiements')+'</div>')+'<details class="card admin-dashboard-more"><summary>Autres indicateurs administratifs</summary><div class="cards">'+tiles+extraTiles+'</div><div class="actions">'+btn('/admin/population/nouveau','+ Recenser une personne')+'</div></details></div>');
  }
  return render('Mon espace',populationDashboard(s));
 }
 // Registre familial étendu. Toutes les requêtes de gestion sont réservées au superadministrateur.
 if(admin&&mod==='familles'&&id&&sub==='archive'){
  assert(f,'Action invalide',405);
  assert(await one('SELECT id FROM bk_families WHERE id=? AND archived=0',id),'Famille introuvable',404);
  assert(!(await one('SELECT id FROM bk_members WHERE family_id=? AND archived=0 LIMIT 1',id)),'Archivez ou rattachez d’abord les membres actifs à une autre famille.',409);
  await run('UPDATE bk_families SET archived=1 WHERE id=?',id);await audit(s,'Archivage famille',id);return go('/admin/familles');
 }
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
   const photo=await all("SELECT m.* FROM bk_media m LEFT JOIN bk_family_media fm ON fm.media_id=m.id LEFT JOIN bk_members p ON p.id=m.member_id WHERE (fm.family_id=? OR (fm.family_id IS NULL AND p.family_id=? AND p.archived=0)) AND coalesce(fm.archived,0)=0 AND NOT EXISTS(SELECT 1 FROM bk_settings WHERE key=\'bk:media:archive:\'||m.id) AND m.mime LIKE 'image/%' ORDER BY m.created DESC LIMIT 6",id,id);
   return wrap('Tableau de bord familial','<div class="cards">'+tiles.map(tile).join('')+'<a class="card dashboard-stat" href="'+root+'/branches"><div class="muted">Branches</div><div class="stat">'+branches.length+'</div></a><a class="card dashboard-stat" href="'+root+'/arbre"><div class="muted">Générations renseignées</div><div class="stat">'+generations.length+'</div></a></div>'+card('<h2>Présentation</h2>'+detail([['Quartier',fam.neighborhood],['Contact',fam.contact]])+'<p class="pre record-description">'+esc(fam.history||'Histoire à documenter')+'</p>')+'<div class="grid">'+card('<h2>Anniversaires à venir</h2>'+table(['Membre','Jour / mois'],birthdays.map(m=>[memberLink(m.id),esc(m.birth.slice(5))])))+card('<h2>Événements à venir</h2>'+rowsEntries(entries.filter(r=>r.kind==='evenement'&&r.date>=new Date().toISOString().slice(0,10)).reverse().slice(0,5)))+'</div>'+card('<h2>Dernières inscriptions</h2>'+listMembers([...members].sort((a,b)=>b.id-a.id).slice(0,5)))+card('<h2>Dernières archives familiales</h2>'+rowsEntries(entries.slice(0,8))+table(['Date','Registre villageois existant'],legacy.map(r=>[esc(r.date),link(base+'/'+r.module+'/'+r.id,r.title)])))+card('<h2>Dernières photographies</h2><div class="grid gallery">'+photo.map(m=>'<a href="/media/'+esc(m.id)+'"><img src="/media/'+esc(m.id)+'" alt="'+esc(m.title)+'"></a>').join('')+'</div>'),btn(root+'/modifier','Modifier la famille')+print+form(s,root+'/archive','','Supprimer (corbeille)','data-confirm="Archiver cette famille ?"'));
  }
  if(section==='membres'){
   assert(!f,'Action invalide');const filter=u.searchParams.get('filtre')||'', branch=Number(u.searchParams.get('branche'))||0;
   const assignments=await all('SELECT member_id,branch_id FROM bk_member_details WHERE branch_id IN (SELECT id FROM bk_family_branches WHERE family_id=?)',id);
   const filters={hommes:m=>/^(m|masculin|homme)$/i.test(m.sex),femmes:m=>/^(f|féminin|feminin|femme)$/i.test(m.sex),vivants:m=>m.status==='Vivant',decedes:m=>m.status==='Décédé',mineurs:m=>m.status==='Vivant'&&m.birth&&parseInt(age(m.birth,m.death))<18,adultes:m=>m.status==='Vivant'&&m.birth&&parseInt(age(m.birth,m.death))>=18};
   const rows=members.filter(m=>match(m.name,m.profession,m.status)&&(!filters[filter]||filters[filter](m))&&(!branch||assignments.some(a=>a.member_id===m.id&&a.branch_id===branch)));
   return wrap('Membres de la famille',card('<form method="get" class="formgrid">'+field('Recherche','q',q)+select('Filtre','filtre',[['','Tous'],...Object.keys(filters).map(k=>[k,k])],filter)+select('Branche','branche',[['','Toutes'],...branchOpts.slice(1)],branch)+'<button>Filtrer</button></form>'+listMembers(rows)),btn(base+'/population/nouveau?family='+id,'+ Recenser une personne')+print);
  }
  if(section==='branches'){
   const b=item&&item!=='nouveau'?branches.find(x=>String(x.id)===item):{};assert(b,'Branche introuvable',404);
   if(f&&action==='supprimer'){assert(b.id,'Branche introuvable');assert(!await one('SELECT member_id FROM bk_member_details WHERE branch_id=? LIMIT 1',b.id)&&!await one('SELECT id FROM bk_family_entries WHERE branch_id=? LIMIT 1',b.id)&&!await one('SELECT media_id FROM bk_family_media WHERE branch_id=? LIMIT 1',b.id),'Retirez ou rattachez les données de cette branche avant de la supprimer.',409);await run('DELETE FROM bk_family_branches WHERE id=? AND family_id=?',b.id,id);await audit(s,'Suppression branche',b.id);return go(root+'/branches');}
   if(f){const name=pick(f,'name');assert(name,'Nom obligatoire');const vals=[name,pick(f,'reference'),validMember('ancestor_id'),validMember('responsible_id'),pick(f,'history',100000)];
    if(item&&item!=='nouveau')await run('UPDATE bk_family_branches SET name=?,reference=?,ancestor_id=?,responsible_id=?,history=? WHERE id=? AND family_id=?',...vals,item,id);
    else await run('INSERT INTO bk_family_branches(name,reference,ancestor_id,responsible_id,history,family_id) VALUES(?,?,?,?,?,?)',...vals,id);
    await audit(s,'Branche familiale',id);return go(root+'/branches')}
   if(item)return wrap('Branche familiale',card(form(s,path,'<div class="formgrid">'+field('Nom','name',b.name,'text',true)+field('Référence','reference',b.reference)+select('Ancêtre','ancestor_id',memberOpts,b.ancestor_id)+select('Responsable','responsible_id',memberOpts,b.responsible_id)+field('Histoire et description','history',b.history,'textarea')+'</div>'))+(b.id?card(btn(root+'/membres?branche='+b.id,'Membres de cette branche')+(b.ancestor_id?btn(base+'/genealogie/'+b.ancestor_id,'Arbre de la branche'):'')+form(s,root+'/branches/'+b.id+'/supprimer','','Supprimer la branche','data-confirm="Supprimer uniquement une branche sans données rattachées ?"')):''));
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
   const media=await all("SELECT m.*,fm.album,fm.date,fm.location,fm.description,fm.persons,fm.entry_id,fm.branch_id,fm.archived AS hidden FROM bk_media m LEFT JOIN bk_family_media fm ON fm.media_id=m.id LEFT JOIN bk_members p ON p.id=m.member_id WHERE (fm.family_id=? OR (fm.family_id IS NULL AND p.family_id=? AND p.archived=0)) AND coalesce(fm.archived,0)=0 AND NOT EXISTS(SELECT 1 FROM bk_settings WHERE key=\'bk:media:archive:\'||m.id) ORDER BY m.created DESC",id,id);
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
   const adopt=await all("SELECT r.* FROM bk_family_links r JOIN bk_members a ON a.id=r.person_a JOIN bk_members b ON b.id=r.person_b WHERE a.family_id=? AND b.family_id=? AND a.archived=0 AND b.archived=0 AND r.type='enfant_adoptif'",id,id);
   let nodes=0;function tree(mid,up,depth,seen){if(depth>12||nodes++>500||seen.has(mid))return '';const m=members.find(m=>m.id===mid);if(!m)return '';const next=new Set(seen).add(mid);const other=rs.filter(r=>r.kind==='parent'&&(up?r.child===mid:r.parent===mid)).map(r=>up?r.parent:r.child);const spouse=rs.filter(r=>r.kind==='conjoint'&&(r.parent===mid||r.child===mid)).map(r=>memberLink(r.parent===mid?r.child:r.parent));
    const adoption=adopt.filter(r=>r.person_a===mid||r.person_b===mid).map(r=>{const related=r.person_a===mid?r.person_b:r.person_a;return esc(labelFor(baseTypes.find(t=>t.code===(r.person_a===mid?'enfant_adoptif':'parent_adoptif')),members.find(p=>p.id===related)?.sex))+' : '+memberLink(related)});
    return '<li><details open><summary>'+memberLink(mid)+'</summary>'+(spouse.length?'<p>Conjoints : '+spouse.join(' · ')+'</p>':'')+(adoption.length?'<p>Adoption : '+adoption.join(' · ')+'</p>':'')+(other.length?'<ul>'+other.map(x=>tree(x,up,depth+1,next)).join('')+'</ul>':'')+'</details></li>'}
   return wrap('Arbre généalogique familial',card('<form method="get">'+select('Personne de référence','membre',memberOpts,selected)+'<button>Afficher</button></form>')+(current?card('<div class="actions"><button type="button" class="secondary" data-tree-zoom="-0.1">− Zoom</button><button type="button" class="secondary" data-tree-zoom="0.1">+ Zoom</button><button type="button" class="secondary" data-tree-expand>Tout déplier</button></div><h2>Ascendance de '+esc(current.name)+'</h2><div class="family-tree" data-tree><ul>'+tree(selected,true,0,new Set())+'</ul></div><h2>Descendance de '+esc(current.name)+'</h2><div class="family-tree" data-tree><ul>'+tree(selected,false,0,new Set())+'</ul></div><p class="muted">Cliquez sur les flèches pour déplier ou replier les branches. Limite : 12 générations et 500 nœuds par vue. Les liens hors de la famille apparaissent sur les fiches individuelles.</p>'):'<p>Aucun membre inscrit.</p>'),print);
  }
  if(section==='recherche'){
   assert(!f,'Action invalide');const entries=await entryRows();
   const files=await all("SELECT m.id,m.title,fm.album,fm.description,fm.persons FROM bk_media m LEFT JOIN bk_family_media fm ON fm.media_id=m.id LEFT JOIN bk_members p ON p.id=m.member_id WHERE (fm.family_id=? OR (fm.family_id IS NULL AND p.family_id=? AND p.archived=0)) AND coalesce(fm.archived,0)=0 AND NOT EXISTS(SELECT 1 FROM bk_settings WHERE key=\'bk:media:archive:\'||m.id)",id,id);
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
   const bookPhotos=await all("SELECT m.id,m.title FROM bk_media m LEFT JOIN bk_family_media fm ON fm.media_id=m.id LEFT JOIN bk_members p ON p.id=m.member_id WHERE (fm.family_id=? OR (fm.family_id IS NULL AND p.family_id=? AND p.archived=0)) AND coalesce(fm.archived,0)=0 AND NOT EXISTS(SELECT 1 FROM bk_settings WHERE key=\'bk:media:archive:\'||m.id) AND m.mime LIKE 'image/%' ORDER BY m.created DESC",id,id);
   return wrap(item==='livre'?'Livre de famille':'Rapports de famille',card('<div class="actions">'+btn(root+'/rapports/csv','Exporter la liste (CSV / Excel)')+btn(root+'/rapports/livre','Livre de famille')+print+'</div><p class="muted">Choisissez le format A4 ou A5, l’orientation et le PDF dans la boîte d’impression du navigateur.</p>')+(item==='livre'?card('<div class="book-cover">'+seal+'<p class="eyebrow">Mémoire et transmission</p><h1>'+esc(fam.name)+'</h1><p>BOUAKRO DIGITAL · Livre familial</p><p>'+esc(new Date().toLocaleDateString('fr-FR'))+'</p></div>')+card('<h2>Sommaire</h2><p>1. Histoire · 2. Branches · 3. Biographies · 4. Chronologie · 5. Photographies</p><h2>Préface</h2><p>Ce livre conserve la mémoire de la famille pour les générations présentes et futures.</p><h2>Histoire de la famille</h2><p class="pre">'+esc(fam.history)+'</p><h2>Branches</h2>'+branches.map(b=>'<h3>'+esc(b.name)+'</h3><p class="pre">'+esc(b.history)+'</p>').join(''))+members.map(m=>card('<h2>'+memberLink(m.id)+'</h2>'+detail([['Naissance',m.birth],['Statut',m.status],['Profession',m.profession]])+'<p class="pre">'+esc(m.biography)+'</p>'+detail(extendedFields.filter(([l,k])=>!['adresse','acte','cni'].includes(k)).map(([l,k])=>[l,dataOf(bios.find(b=>b.member_id===m.id))[k]]))+btn(root+'/arbre?membre='+m.id,'Arbre généalogique'))).join('')+card('<h2>Chronologie & témoignages</h2>'+rowsEntries(entries))+card('<h2>Album de famille</h2><div class="grid gallery">'+bookPhotos.map(p=>'<figure><img src="/media/'+esc(p.id)+'" alt="'+esc(p.title)+'"><figcaption>'+esc(p.title)+'</figcaption></figure>').join('')+'</div>'):'')+card('<h2>Registre des membres</h2>'+listMembers(members)),print);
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
   if(id&&id!=='nouveau'){
    assert(await one('SELECT id FROM bk_families WHERE id=? AND archived=0',id),'Famille introuvable',404);
    await run('UPDATE bk_families SET name=?,head=?,neighborhood=?,history=?,contact=? WHERE id=?',...vals,id);
   }else await run('INSERT INTO bk_families(name,head,neighborhood,history,contact) VALUES(?,?,?,?,?)',...vals);
   await audit(s,'Famille enregistrée',n);return go(base+'/familles');
  }
  if(id){
   const isNew=id==='nouveau',root=base+'/familles',familyPath=isNew?root:root+'/'+id;
   const r=isNew?{}:await one('SELECT * FROM bk_families WHERE id=? AND archived=0',id);
   assert(r,'Famille introuvable',404);
   const members=isNew?[]:await all('SELECT id,name,sex,status FROM bk_members WHERE family_id=? AND archived=0 ORDER BY name,id',id);
   const back=isNew?root:familyPath,backLabel=isNew?'Retour aux familles':'Tableau de bord familial';
   const title=isNew?'Nouvelle famille':'Fiche famille';
   const inputs='<div class="family-form-grid">'+field('Nom de famille *','name',r.name,'text',true)+field('Chef de famille *','head',r.head,'text',true)+field('Quartier','neighborhood',r.neighborhood)+field('Contact','contact',r.contact,'tel')+'</div>';
   const editor='<section class="card family-editor"><form method="post" action="'+esc(isNew?root:familyPath+'/modifier')+'" class="family-editor-form"><input type="hidden" name="csrf" value="'+esc(s.csrf)+'">'+
    sectionForm('01','Identification et coordonnées','Renseignez les informations essentielles de la famille.',inputs)+
    sectionForm('02','Histoire et patrimoine familial','Consignez les origines, les événements marquants et les informations à transmettre aux générations futures.',field('Histoire de la famille','history',r.history,'textarea')+'<small class="family-field-help">Facultatif · Les paragraphes et les retours à la ligne sont conservés.</small>')+
    '<div class="record-footer family-form-footer"><span class="muted">* Champs obligatoires</span><div class="actions">'+link(back,'Annuler','btn secondary')+'<button type="submit">'+(isNew?'Enregistrer la famille':'Enregistrer les modifications')+'</button></div></div></form></section>';
   const printFields='<section class="family-print-summary"><h2>Identification et coordonnées</h2>'+detail([['Nom de famille',r.name],['Chef de famille',r.head],['Quartier',r.neighborhood],['Contact',r.contact]])+'<h2>Histoire et patrimoine familial</h2><p class="pre record-description">'+esc(r.history||'Non renseignée')+'</p></section>';
   const memberRows=members.length?table(['Matricule','Nom et prénoms','Sexe','Statut'],members.map(m=>['<span class="family-matricule">'+esc(ref(m.id))+'</span>',link(base+'/population/'+m.id,m.name),esc(m.sex||'—'),esc(m.status||'—')])):'<div class="family-empty"><span class="family-empty-icon" aria-hidden="true">0</span><div><h3>Aucun membre rattaché</h3><p>'+ (isNew?'Enregistrez d’abord la famille pour pouvoir y rattacher ses membres.':'Aucun membre actif n’est actuellement enregistré dans cette famille.')+'</p></div></div>';
   const attached='<section class="card family-members"><div class="family-members-head"><div><h2>Membres rattachés <span class="tag">'+members.length+'</span></h2><p class="muted">Registre des membres actifs associés à cette famille.</p></div>'+(isNew?'':'<div class="actions">'+link(familyPath+'/membres','Voir la liste','btn secondary')+btn(base+'/population/nouveau?family='+id,'+ Recenser une personne')+'</div>')+'</div>'+memberRows+'</section>';
   const hero='<section class="family-sheet-banner"><div class="family-sheet-identity"><span class="family-sheet-mark" aria-hidden="true">'+esc(isNew?'F':(r.name||'F').trim()[0]?.toUpperCase()||'F')+'</span><div><p class="eyebrow">Registre des familles</p><h2>'+esc(isNew?'Enregistrement d’une famille':r.name)+'</h2><p>'+esc(isNew?'Identité, coordonnées et mémoire familiale.':'Chef de famille : '+r.head)+'</p></div></div><div class="family-sheet-counter"><strong>'+members.length+'</strong><span>Membre'+(members.length===1?'':'s')+' rattaché'+(members.length===1?'':'s')+'</span></div></section>';
   return render('Famille',head(title,link(back,backLabel,'btn secondary')+print)+'<div class="family-sheet'+(isNew?' is-new':'')+'">'+hero+editor+(!isNew?printFields:'')+attached+'</div>');
  }
  const rows=await all('SELECT f.*, (SELECT count(*) FROM bk_members WHERE family_id=f.id AND archived=0) n FROM bk_families f WHERE archived=0 AND (name LIKE ? OR head LIKE ?) ORDER BY name','%'+q+'%','%'+q+'%');
  return render('Familles',head('Familles',btn(base+'/familles/nouveau','+ Nouvelle famille')+print)+card(search(q)+table(['Famille','Chef','Quartier','Membres'],rows.map(r=>[link(base+'/familles/'+r.id,r.name),esc(r.head),esc(r.neighborhood),r.n]))));
 }
 if(admin&&mod==='archives'){
  const kinds={membre:'bk_members',dossier:'bk_records',famille:'bk_families',archive_familiale:'bk_family_entries'};
  if(f){
   const type=pick(f,'type');assert(id&&(['recensement','media','media_familial'].includes(type)||Object.prototype.hasOwnProperty.call(kinds,type)),'Type invalide');
   if(type==='recensement'||type==='media')await run('DELETE FROM bk_settings WHERE key=?',(type==='recensement'?censusArchivePrefix:'bk:media:archive:')+id);
   else if(type==='media_familial')await run('UPDATE bk_family_media SET archived=0 WHERE media_id=?',id);
   else{if(type==='membre')assert(await one('SELECT m.id FROM bk_members m JOIN bk_families f ON f.id=m.family_id WHERE m.id=? AND f.archived=0',id),'Restaurez la famille en premier.');await run('UPDATE '+kinds[type]+' SET archived=0 WHERE id=?',id);}
   await audit(s,'Restauration',type+':'+id);return go(base+'/archives');
  }
  const members=await all('SELECT id,name FROM bk_members WHERE archived=1'),records=await all('SELECT id,title,module FROM bk_records WHERE archived=1'),families=await all('SELECT id,name FROM bk_families WHERE archived=1'),
  census=await all("SELECT id,name FROM bk_census WHERE EXISTS(SELECT 1 FROM bk_settings WHERE key='bk:census:archive:'||bk_census.id)"),
  media=await all("SELECT id,title FROM bk_media WHERE EXISTS(SELECT 1 FROM bk_settings WHERE key='bk:media:archive:'||bk_media.id) UNION SELECT f.id,f.filename title FROM bk_census_files f WHERE EXISTS(SELECT 1 FROM bk_settings WHERE key='bk:media:archive:'||f.id) AND NOT EXISTS(SELECT 1 FROM bk_media WHERE id=f.id)");
  const familyEntries=await all('SELECT id,title FROM bk_family_entries WHERE archived=1'),familyFiles=await all('SELECT m.id,m.title FROM bk_family_media f JOIN bk_media m ON m.id=f.media_id WHERE f.archived=1');
  const restore=(r,type)=>form(s,base+'/archives/'+r.id,'<input type="hidden" name="type" value="'+type+'">','Restaurer');
  return render('Corbeille',head('Corbeille et restauration')+card('<h2>Membres archivés</h2>'+table(['Membre','Action'],members.map(m=>[esc(m.name),restore(m,'membre')]))+'<h2>Familles archivées</h2>'+table(['Famille','Action'],families.map(r=>[esc(r.name),restore(r,'famille')]))+'<h2>Recensements archivés</h2>'+table(['Dossier','Action'],census.map(r=>[esc(r.name),restore(r,'recensement')]))+'<h2>Dossiers archivés</h2>'+table(['Dossier','Module','Action'],records.map(r=>[esc(r.title),esc(modules[r.module]?.[0]),restore(r,'dossier')]))+'<h2>Fichiers archivés</h2>'+table(['Document','Action'],media.map(r=>[esc(r.title),restore(r,'media')]))+'<h2>Archives familiales</h2>'+table(['Titre','Action'],familyEntries.map(r=>[esc(r.title),restore(r,'archive_familiale')]))+'<h2>Médias familiaux</h2>'+table(['Titre','Action'],familyFiles.map(r=>[esc(r.title),restore(r,'media_familial')]))));
 }
 if(admin&&mod==='genealogie'&&id){
  const root=await getMember(id);
  const members=await all('SELECT id,name,sex FROM bk_members WHERE archived=0'),relations=await all("SELECT * FROM bk_relations");
  const names=new Map(members.map(m=>[m.id,m.name])),adoptions=await all("SELECT * FROM bk_family_links WHERE type='enfant_adoptif' OR type='parent_adoptif'");
  let nodes=0;
  function branch(mid,up,depth,seen){
   if(depth>12||nodes++>=500||seen.has(mid)||!names.has(mid))return '';
   const next=new Set(seen).add(mid),related=relations.filter(r=>r.kind==='parent'&&(up?r.child===mid:r.parent===mid)).map(r=>up?r.parent:r.child).filter(x=>names.has(x));
   const spouse=relations.filter(r=>r.kind==='conjoint'&&(r.parent===mid||r.child===mid)).map(r=>r.parent===mid?r.child:r.parent).filter(x=>names.has(x));
   const adoption=adoptions.filter(r=>r.person_a===mid||r.person_b===mid).map(r=>{
    const other=r.person_a===mid?r.person_b:r.person_a,code=r.person_a===mid?r.type:baseTypes.find(t=>t.code===r.type).inverse;
    return names.has(other)?esc(labelFor(baseTypes.find(t=>t.code===code),members.find(p=>p.id===other)?.sex))+' : '+link('/admin/population/'+other,names.get(other)):'';
   }).filter(Boolean);
   return '<li><details open><summary>'+link('/admin/population/'+mid,names.get(mid),'tree-node')+'</summary>'+(spouse.length?'<p>Conjoints : '+spouse.map(x=>link('/admin/population/'+x,names.get(x))).join(' · ')+'</p>':'')+(adoption.length?'<p>Adoption : '+adoption.join(' · ')+'</p>':'')+(related.length?'<ul>'+related.map(x=>branch(x,up,depth+1,next)).join('')+'</ul>':'')+'</details></li>';
  }
  const up=branch(root.id,true,0,new Set());nodes=0;const down=branch(root.id,false,0,new Set());
  return render('Arbre généalogique',head('Généalogie de '+root.name,btn('/admin/population/'+root.id,'Retour à la fiche')+print)+card('<h2>Ascendance</h2><div class="family-tree"><ul>'+up+'</ul></div><h2>Descendance</h2><div class="family-tree"><ul>'+down+'</ul></div><p class="muted">Douze générations et 500 nœuds maximum par vue. Les liens adoptifs sont indiqués séparément, sans confusion avec la filiation directe. Cliquez sur un nom pour consulter sa fiche.</p>'));
 }
 if((mod==='population'&&admin)||(!admin&&['profil','membres','descendants'].includes(mod))||(admin&&mod==='genealogie')){
  if(mod==='profil')return go(base+'/membres/'+s.member_id);
  const list=!id||mod==='descendants'||mod==='genealogie';
  if(list){
   assert(admin||active(s),'Abonnement requis. Rendez-vous dans Mon abonnement.',403);
   if(admin&&mod==='population'){
    const fsex=u.searchParams.get('sexe')||'',stat=u.searchParams.get('statut')||'',origine=u.searchParams.get('origine')??'recensement',quartier=u.searchParams.get('quartier')||'',min=u.searchParams.get('age_min'),max=u.searchParams.get('age_max'),limit=[10,25,50,100].includes(Number(u.searchParams.get('taille')))?Number(u.searchParams.get('taille')):25,cur=Math.max(1,Math.min(100000,Number(u.searchParams.get('page'))||1));
    const sort={nom:'m.name COLLATE NOCASE',age:'m.birth DESC',famille:'f.name COLLATE NOCASE',matricule:'m.id'}[u.searchParams.get('tri')]||'m.name COLLATE NOCASE';
    const censusExpr="EXISTS(SELECT 1 FROM bk_census c WHERE c.member_id=m.id AND c.status='approved')";
    const wardExpr="coalesce(json_extract(ps.value,'$.neighborhood'),(SELECT json_extract(c.data,'$.neighborhood') FROM bk_census c WHERE c.member_id=m.id AND c.status='approved' AND json_extract(c.decisions,'$.neighborhood')='approved' ORDER BY c.reviewed DESC,c.id DESC LIMIT 1),f.neighborhood,'')";
    const conditions=["m.archived=0","f.archived=0","(m.name LIKE ? OR f.name LIKE ? OR f.head LIKE ? OR 'BK-M-'||printf('%06d',m.id) LIKE ?)"],args=Array(4).fill('%'+q+'%');
    if(fsex==='Masculin')conditions.push("lower(m.sex) IN ('m','homme','masculin')");else if(fsex==='Féminin')conditions.push("lower(m.sex) IN ('f','femme','féminin','feminin')");else if(fsex){conditions.push("lower(m.sex)=lower(?)");args.push(fsex);}
    if(stat){conditions.push('m.status=?');args.push(stat);}
    if(origine==='recensement')conditions.push(censusExpr);if(origine==='historique')conditions.push('NOT '+censusExpr);
    if(quartier){conditions.push(wardExpr+'=?');args.push(quartier);}
    if(min!==null&&min!==''&&Number.isFinite(Number(min))){conditions.push("m.birth<>'' AND "+officialAge+">=?");args.push(Number(min));}
    if(max!==null&&max!==''&&Number.isFinite(Number(max))){conditions.push("m.birth<>'' AND "+officialAge+"<=?");args.push(Number(max));}
    const from=" FROM bk_members m JOIN bk_families f ON f.id=m.family_id LEFT JOIN bk_settings ps ON ps.key='bk:profile:changes:'||m.id WHERE "+conditions.join(' AND ');
    const columns=['Matricule','Nom et prénoms','Sexe','Naissance','Âge','Famille','Chef de famille','Quartier','Résidence','Profession','Situation matrimoniale','Statut','Origine'];
    const exportAll=u.searchParams.get('export')==='csv';
    const rows=await all("SELECT m.*,f.name family,f.head,"+wardExpr+" quartier,"+censusExpr+" verified,(SELECT media.id FROM bk_media media WHERE media.member_id=m.id AND media.mime LIKE 'image/%' AND NOT EXISTS(SELECT 1 FROM bk_settings WHERE key='bk:media:archive:'||media.id) ORDER BY CASE WHEN media.title LIKE 'Portrait recensement%' THEN 0 ELSE 1 END,media.created DESC LIMIT 1) photo"+from+" ORDER BY "+sort+",m.id"+(exportAll?' LIMIT 10000':' LIMIT ? OFFSET ?'),...args,...(exportAll?[]:[limit,(cur-1)*limit]));
    const values=r=>[ref(r.id),r.name,r.sex,r.birth,age(r.birth,r.death),r.family,r.head,r.quartier,r.residence,r.profession,r.marital,r.status,r.verified?'Recensement validé':'Fiche antérieure'];
    if(exportAll){await audit(s,'Export population','Registre filtré');return csvResponse([columns,...rows.map(values)],'population-bouakro.csv');}
    const count=(await one('SELECT count(*) n'+from,...args)).n,linkPage=(p,extra={})=>'/admin/population?'+new URLSearchParams({...Object.fromEntries(u.searchParams),page:p,...extra});
    const filters='<form method="get" class="formgrid">'+field('Recherche','q',q)+select('Sexe','sexe',[['','Tous'],['Masculin','Masculin'],['Féminin','Féminin'],['Non précisé','Non précisé']],fsex)+select('Statut','statut',[['','Tous'],['Vivant','Vivant'],['Décédé','Décédé'],['Inconnu','Inconnu']],stat)+select('Origine','origine',[['','Toutes'],['recensement','Recensement validé'],['historique','Fiche antérieure']],origine)+field('Quartier','quartier',quartier)+field('Âge minimum','age_min',min||'','number')+field('Âge maximum','age_max',max||'','number')+select('Trier par','tri',[['nom','Nom'],['age','Âge'],['famille','Famille'],['matricule','Matricule']],u.searchParams.get('tri'))+select('Par page','taille',[10,25,50,100].map(n=>[n,n]),limit)+'<button>Filtrer</button></form>';
    return render('Population',head('Population générale',btn('/recensement','+ Recensement')+btn(linkPage(1,{export:'csv'}),'Exporter CSV / Excel')+print)+card(filters+'<p class="muted">'+count+' personne(s) · Page '+cur+' / '+Math.max(1,Math.ceil(count/limit))+'</p>'+table(['Photo',...columns],rows.map(r=>[r.photo?'<a href="/admin/population/'+r.id+'"><img class="population-thumb" src="/media/'+esc(r.photo)+'" alt="Portrait"></a>':'—',...values(r).map((v,i)=>i===1?link('/admin/population/'+r.id,v):esc(v))]))+'<div class="actions">'+(cur>1?btn(linkPage(cur-1),'Précédent'):'')+(cur*limit<count?btn(linkPage(cur+1),'Suivant'):'')+'</div>'));
   }
   let rows=await all("SELECT m.id,m.name,m.sex,m.status,m.birth,f.name family,(SELECT count(*) FROM bk_census c WHERE c.member_id=m.id AND c.status='approved') census_count FROM bk_members m JOIN bk_families f ON f.id=m.family_id WHERE m.archived=0 AND (m.name LIKE ? OR f.name LIKE ?) ORDER BY m.name",'%'+q+'%','%'+q+'%');
   if(!admin){const selected=[];for(const r of rows){if(await allowed(r.id))selected.push(r)}rows=selected}
   return render('Membres',head(mod==='genealogie'?'Répertoire généalogique':admin?'Population':'Famille autorisée',admin?btn(base+'/population/nouveau','+ Nouveau recensement')+print:'')+card(search(q)+table(['Matricule','Nom','Famille','Sexe','Statut',...(admin?['Origine']:[])],rows.map(r=>[ref(r.id),link(base+(mod==='genealogie'?'/genealogie/':admin?'/population/':'/membres/')+r.id,r.name),esc(r.family),esc(r.sex),esc(r.status),...(admin?[r.census_count?'Recensement validé':'Fiche antérieure']:[])]))));
  }
  if(id==='nouveau'){
   assert(admin,'Accès interdit',403);
   assert(!f,'Toute nouvelle personne doit être inscrite par le formulaire de recensement, puis validée.',409);
   return go('/recensement'+(u.searchParams.get('family')?'?famille='+encodeURIComponent(u.searchParams.get('family')):''));
  }
  if(sub==='modifier'){
   assert(admin,'Accès interdit',403);
   const m=id==='nouveau'?{}:await getMember(id);
   const families=await all('SELECT id,name,head FROM bk_families WHERE archived=0 ORDER BY name');
   assert(families.length,'Créez d’abord une famille.');
   if(f){
    assert(pick(f,'name')&&families.some(r=>String(r.id)===pick(f,'family_id')),'Nom ou famille invalide');
    const keys=memberFields.map(x=>x[1]).concat(['status']);
    const values=keys.map(k=>pick(f,k));
    const cols=['family_id',...keys,'consent'],vals=[Number(f.get('family_id')),...values,chk(f,'consent')];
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
   if(sub==='verifier-code'){
    // Only authenticated administrators may verify a voluntarily supplied
    // code against the selected member. No code or hash is rendered or logged.
    assert(env.CODE_PEPPER?.length>=32,'Configuration de sécurité incomplète.',503);
    const now=Math.floor(Date.now()/900000);
    for(const [key,limit] of [['verify-member-code:admin',30],['verify-member-code:'+m.id,5]]){
     await run('INSERT INTO bk_rate VALUES(?,?,1) ON CONFLICT(key) DO UPDATE SET attempts=CASE WHEN window=excluded.window THEN attempts+1 ELSE 1 END,window=excluded.window',key,now);
     assert((await one('SELECT attempts FROM bk_rate WHERE key=?',key)).attempts<=limit,'Limite de vérification atteinte. Réessayez dans 15 minutes.',429);
    }
    const candidate=normalizeMemberCode(pick(f,'verification_code',256));
    const matches=!!(candidate&&m.code_hash&&equal(m.code_hash,await hmac(candidate,env.CODE_PEPPER)));
    const activeFamily=!m.family_archived;
    const result=!candidate?'Format du code invalide.':!m.code_hash?'Aucun code n’est enregistré pour ce membre.':matches?'Code reconnu pour ce membre.':'Code non reconnu pour ce membre. Vérifiez le dernier code délivré et la conservation de CODE_PEPPER.';
    await audit(s,'Vérification code du membre',String(m.id)+' : '+(matches?'valide':'non reconnu'));
    return render('Vérification de connexion',head('Diagnostic de connexion Population')+card('<div class="alert '+(matches&&activeFamily?'':'error')+'" role="status">'+esc(result)+'</div>'+detail([['Membre',m.name],['Nom du chef à saisir',m.head],['Matricule de connexion',ref(m.id)],['Famille',activeFamily?'Active':'Archivée — connexion refusée'],['Abonnement (échéance)',m.expiry||'Non souscrit']])+(matches&&activeFamily?'<p>Ce code et ce matricule permettent la connexion Population, sous réserve des limites anti-tentatives. Les droits de consultation et l’abonnement restent inchangés.</p>':'<p>Ne renouvelez le code qu’après vérification de l’identité du membre. Un renouvellement invalide son ancien code et ses sessions.</p>')+btn(memberPath+'#compte','Retour à la fiche')));
   }
   if(sub==='code'){
    assert(!m.family_archived,'La famille est archivée : rétablissez son accès avant de délivrer un code.',403);
    const {code}=await issueMemberCode(hash=>db.batch([sql('UPDATE bk_members SET code_hash=? WHERE id=?',hash,id),sql('DELETE FROM bk_sessions WHERE member_id=?',id)]));
    await audit(s,'Renouvellement code',id);return render('Code confidentiel',head('Nouveau code')+credentialCard(code,m,memberPath));
   }
   if(sub==='relation'){
    const other=Number(f.get('other')),kind=pick(f,'kind',100);assert(Number.isSafeInteger(other)&&other>0&&other!==m.id,'Relation invalide');
    await getMember(other);
    const catalog=await relationTypes(),type=catalog.find(t=>t.code===kind);assert(type,'Type de relation invalide');
    const nature=pick(f,'nature',30),date=pick(f,'date',10),notes=pick(f,'notes',4000),documentId=pick(f,'document_id',100)||null;
    assert(natureOptions.some(([v])=>v===nature),'Nature invalide');
    assert(!date||(/^\d{4}-\d{2}-\d{2}$/.test(date)&&!Number.isNaN(Date.parse(date))&&new Date(date).toISOString().slice(0,10)===date),'Date invalide');
    if(documentId)assert(await one('SELECT id FROM bk_media WHERE id=? AND member_id IN (?,?)',documentId,m.id,other),'Document non rattaché à l’un des membres');
    if(['parent','enfant','conjoint','epoux'].includes(kind)){
     const spouse=['conjoint','epoux'].includes(kind);
     assert(spouse||!nature||nature==='biologique','Pour un lien non biologique, choisissez Adoption et tutelle ou Parenté coutumière.');
     let a=kind==='enfant'?m.id:other,b=kind==='enfant'?other:m.id;if(spouse){a=Math.min(m.id,other);b=Math.max(m.id,other)}
     const core=spouse?'conjoint':'parent';
     // The old genealogy trigger is retained, including its cycle check.
     await db.batch([sql('INSERT INTO bk_relations(parent,child,kind) VALUES(?,?,?)',a,b,core),sql('INSERT INTO bk_relation_details(parent,child,kind,type,nature,date,notes,document_id) VALUES(?,?,?,?,?,?,?,?)',a,b,core,spouse?kind:'parent',nature,date,notes,documentId)]);
    }else{
     const [a,b,code]=canonicalLink(m.id,other,type);
     await run('INSERT INTO bk_family_links(person_a,person_b,type,nature,date,notes,document_id) VALUES(?,?,?,?,?,?,?)',a,b,code,nature,date,notes,documentId);
    }
    await audit(s,'Relation ajoutée',id+' / '+other+' / '+kind);return go(memberPath+'#relations');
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
   if(sub==='relation-supprimer'){
    const extra=Number(f.get('link_id'));
    if(extra){await run('DELETE FROM bk_family_links WHERE id=? AND (person_a=? OR person_b=?)',extra,id,id)}
    else{const a=Number(f.get('parent')),b=Number(f.get('child')),k=pick(f,'kind');assert((a===m.id||b===m.id)&&['parent','conjoint'].includes(k),'Relation invalide');await db.batch([sql('DELETE FROM bk_relation_details WHERE parent=? AND child=? AND kind=?',a,b,k),sql('DELETE FROM bk_relations WHERE parent=? AND child=? AND kind=?',a,b,k)])}
    await audit(s,'Relation retirée',id);return go(memberPath+'#relations');
   }
   if(sub==='archive'){await db.batch([sql('UPDATE bk_members SET archived=1 WHERE id=?',id),sql('DELETE FROM bk_sessions WHERE member_id=?',id)]);await audit(s,'Archivage membre',id);return go(base+'/population')}
   throw new Err('Action inconnue',404);
  }
  const catalog=await relationTypes(),typeMap=new Map(catalog.map(t=>[t.code,t]));
  const relations=await all("SELECT r.*,d.type,d.nature,d.date,d.notes,d.document_id,m.id other,m.name,m.sex FROM bk_relations r LEFT JOIN bk_relation_details d ON d.parent=r.parent AND d.child=r.child AND d.kind=r.kind JOIN bk_members m ON m.id=CASE WHEN r.parent=? THEN r.child ELSE r.parent END WHERE (r.parent=? OR r.child=?) AND m.archived=0",id,id,id);
  const extra=await all("SELECT r.*,m.id other,m.name,m.sex FROM bk_family_links r JOIN bk_members m ON m.id=CASE WHEN r.person_a=? THEN r.person_b ELSE r.person_a END WHERE (r.person_a=? OR r.person_b=?) AND m.archived=0",id,id,id);
  const rel=[];
  for(const r of relations)if(await allowed(r.other))rel.push({...r,code:r.kind==='conjoint'?(r.type||'conjoint'):m.id===r.parent?'enfant':'parent'});
  for(const r of extra)if(await allowed(r.other)){const t=typeMap.get(r.type);if(t)rel.push({...r,code:m.id===r.person_a?r.type:t.inverse,link_id:r.id});}
  // Inference is administrative only: it must never expose data or grant access
  // to people beyond the existing consent/subscription policy.
  if(admin){
   const people=new Map((await all('SELECT id,name,sex FROM bk_members WHERE archived=0')).map(p=>[p.id,p]));
   const edges=await all("SELECT r.parent,r.child FROM bk_relations r JOIN bk_members a ON a.id=r.parent JOIN bk_members b ON b.id=r.child WHERE r.kind='parent' AND a.archived=0 AND b.archived=0");
   for(const r of inferRelations(m.id,edges,people))if(!rel.some(x=>x.other===r.other&&typeMap.get(x.code)?.category===typeMap.get(r.code)?.category))rel.push({...r,inferred:true});
  }
  const facts=await all("SELECT * FROM bk_records WHERE member_id=? AND archived=0 AND (module='faits' OR module='evenements') ORDER BY date",id);
  const media=await all('SELECT m.* FROM bk_media m LEFT JOIN bk_family_media fm ON fm.media_id=m.id LEFT JOIN bk_records r ON r.id=m.record_id WHERE m.member_id=? AND coalesce(fm.archived,0)=0 AND NOT EXISTS(SELECT 1 FROM bk_settings WHERE key=\'bk:media:archive:\'||m.id) AND (m.record_id IS NULL OR r.archived=0) ORDER BY m.created DESC,m.id',id);
  const visible=admin?media:media.filter(x=>!x.record_id&&x.shared&&x.mime.startsWith('image/'));
  const photos=visible.filter(x=>x.mime.startsWith('image/')&&!x.title.startsWith('Justificatif recensement : ')),documents=visible.filter(x=>!photos.includes(x));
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
  let body=head('Fiche individuelle',admin?btn(memberPath+'/modifier','Modifier la fiche')+btn(memberPath+'/permissions','Autorisations')+btn(memberPath+'/donnees-recensement','Données du recensement')+btn('/admin/genealogie/'+id,'Arbre généalogique')+print: m.id===s.member_id?btn('/population/mes-informations','Mes informations') : '')+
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
  if(admin){
   // Existing installations may not yet have run migration 0004: retain access to old profiles.
   let censusRows=[];try{censusRows=await all("SELECT id,data,decisions,reviewed FROM bk_census WHERE member_id=? AND status='approved' AND NOT EXISTS(SELECT 1 FROM bk_settings WHERE key='bk:census:archive:'||bk_census.id) ORDER BY reviewed DESC",id)}catch(e){if(!/no such table/i.test(String(e.message)))throw e;}
   if(censusRows.length)body+=memberSection('recensement','Informations validées du recensement','Déclarations vérifiées, réservées à l’administration.',censusRows.map(r=>{const d=censusJSON(r.data),decisions=censusJSON(r.decisions);return '<h3>'+link('/admin/recensements/'+r.id,censusRef(r.id))+' · '+esc(r.reviewed)+'</h3>'+memberDetails(censusReviewFields(d).filter(([k])=>decisions[k]==='approved'&&d[k]).map(([k,l])=>[l,k==='birth'?d[k]+' · Âge : '+age(d[k]):d[k]]));}).join(''));
  }
  body+=memberSection('archives','Archives et faits familiaux rattachés','Archives liées à ce membre et à sa famille.',table(['Date','Titre','Catégorie','Description'],familyFacts.map(r=>[esc(r.date),admin?link('/admin/familles/'+m.family_id+'/'+(r.kind==='evenement'?'evenements':r.kind==='archive'?'documents':'faits')+'/'+r.id,r.title):esc(r.title),esc(r.category),'<div class="pre record-description">'+esc(r.description)+'</div>'])));
  const memberOptions=admin?await all('SELECT m.id,m.name,m.sex,f.name family FROM bk_members m JOIN bk_families f ON f.id=m.family_id WHERE m.id<>? AND m.archived=0 ORDER BY m.name',id):[];
  const typeOptions='<label>Type de relation<select name="kind" required data-relation-type><option value="">Choisir un lien</option>'+categories.map(c=>'<optgroup label="'+esc(c)+'" data-category="'+esc(c)+'">'+catalog.filter(t=>t.category===c).map(t=>'<option value="'+esc(t.code)+'">'+esc(optionLabel(t))+'</option>').join('')+'</optgroup>').join('')+'</select></label>';
  const relationEdit=admin?'<div class="member-inline-form"><h3>Ajouter une relation familiale</h3><p class="muted">La personne sélectionnée est liée à '+esc(m.name)+'. Le lien inverse est créé automatiquement sur sa fiche. Les liens de filiation directe alimentent l’arbre généalogique.</p>'+form(s,memberPath+'/relation','<div class="member-relation-fields relation-editor">'+select('Catégorie','category',[['','Toutes les catégories'],...categories.map(c=>[c,c])],'')+typeOptions+'<label>Rechercher un membre<input type="search" data-member-filter placeholder="Nom, famille ou matricule BK-M-…"></label><label>Personne concernée<select name="other" required data-member-select><option value="">Sélectionner un membre</option>'+memberOptions.map(r=>'<option value="'+r.id+'">'+esc(r.name+' · '+r.family+' · '+ref(r.id))+'</option>').join('')+'</select></label>'+select('Nature du lien','nature',natureOptions,'')+field('Date de début (facultative)','date','','date')+select('Pièce justificative (facultative)','document_id',[['','Aucune — importer d’abord dans la fiche'],...media.map(r=>[r.id,r.title+' · '+r.filename])],'')+field('Observations (facultatives)','notes','','textarea')+'</div>','Ajouter le lien','class="member-relation-form"')+'</div>':'';
  const relationGroups=categories.map(c=>{
   const items=rel.filter(r=>typeMap.get(r.code)?.category===c);if(!items.length)return '';
   return '<div class="relation-group"><h3>'+esc(c)+' <span class="tag">'+items.length+'</span></h3>'+table(['Lien','Membre',...(admin?['Précisions','Action']:[])],items.map(r=>{
    const label=labelFor(typeMap.get(r.code),r.sex);
    const info=r.inferred?'<span class="tag">Déduit de la filiation</span>':esc([natureOptions.find(([v])=>v===r.nature)?.[1]||'',r.date].filter(Boolean).join(' · '))+(r.notes?'<p class="pre record-description">'+esc(r.notes)+'</p>':'')+(r.document_id?btn('/media/'+r.document_id+'?view=1','Justificatif'):'');
    const hidden=r.link_id?'<input type="hidden" name="link_id" value="'+r.link_id+'">':'<input type="hidden" name="parent" value="'+r.parent+'"><input type="hidden" name="child" value="'+r.child+'"><input type="hidden" name="kind" value="'+r.kind+'">';
    return [esc(label),link(base+(admin?'/population/':'/membres/')+r.other,r.name),...(admin?[info||'—',r.inferred?'<span class="muted">Calcul automatique</span>':form(s,memberPath+'/relation-supprimer',hidden,'Retirer','class="member-row-action" data-confirm="Retirer ce lien des deux fiches ?"')]:[])];
   }))+'</div>';
  }).join('');
  body+=memberSection('relations','Relations familiales','Liens de parenté, alliances, relations légales et coutumières.',(relationGroups||'<p class="record-empty">Aucune relation familiale enregistrée.</p>')+relationEdit,admin?btn('/admin/parametres/relations','Gérer les types de relation'):'');
  body+=memberSection('chronologie','Chronologie','Faits marquants et événements individuels.',table(['Date','Fait','Description'],accessibleFacts.map(r=>[esc(r.date),admin?link(base+'/'+r.module+'/'+r.id,r.title):esc(r.title),'<div class="pre record-description">'+esc(r.description)+'</div>'])),admin?btn(base+'/faits/nouveau?member='+id,'+ Ajouter un fait'):'');
  const importForm=admin?'<div class="member-upload"><h3>Importer des photographies ou des documents</h3><p class="muted">Sélectionnez plusieurs fichiers en une seule opération.</p>'+form(s,memberPath+'/upload','<div class="record-upload"><div class="member-upload-title">'+field('Titre ou type de document (facultatif)','title')+'</div><label for="member-documents">Fichiers à joindre<input id="member-documents" name="documents" type="file" accept=".pdf,.docx,.jpg,.jpeg,.png,.webp" multiple required data-record-files></label><p>PDF, Word (DOCX), JPEG, PNG, WebP · 10 fichiers maximum · 10 Mo au total par envoi.</p><p class="record-selection" data-file-selection aria-live="polite">Aucun fichier sélectionné.</p></div><div class="record-sharing">'+checked('Autoriser la consultation familiale (photographies uniquement)','shared',0)+'<small>Les PDF et documents Word restent privés. Les proches autorisés peuvent consulter les images partagées sans bouton de téléchargement.</small></div>','Importer les fichiers','enctype="multipart/form-data" class="member-upload-form"')+'</div>':'';
  body+=memberSection('photographies','Photographies et documents',photos.length+' photographie(s) · '+documents.length+' document(s)',
   (admin&&u.searchParams.get('media')==='ok'?'<div class="record-success">Les fichiers ont été enregistrés dans la fiche.</div>':'')+
   '<div class="member-media-group"><h3>Photographies <span class="tag">'+photos.length+'</span></h3>'+photosGrid(photos,admin)+'</div>'+
   (admin?'<div class="member-media-group"><h3>Documents et pièces justificatives <span class="tag">'+documents.length+'</span></h3>'+recordFiles(documents,'Aucun document enregistré sur cette fiche.')+'</div>':'')+importForm);
  if(admin)body+=memberSection('compte','Administration du compte','Gestion de l’accès et de l’archivage du membre.','<div class="member-account-grid"><div><h3>Abonnement</h3><p>'+esc(m.expiry||'Non souscrit')+'</p></div><div><h3>Code de connexion</h3>'+detail([['Chef de famille à saisir',m.head],['Matricule de connexion',ref(m.id)],['Code confidentiel',m.code_hash?'Enregistré — non consultable':'Non attribué'],['Famille',m.family_archived?'Archivée — connexion refusée':'Active']])+'<p class="muted">Si le code est perdu ou invalide, générez-en un nouveau après vérification de l’identité du membre.</p>'+form(s,memberPath+'/verifier-code','<label>Code communiqué par le membre<input type="password" name="verification_code" autocomplete="off" required></label>','Vérifier le code sans le remplacer','class="member-code-verify"')+form(s,memberPath+'/code','','Générer un nouveau code','data-confirm="Le code précédent et les sessions du membre seront révoqués. Continuer ?"')+'</div><div><h3>Archivage</h3><p class="muted">Conserver la fiche hors du registre actif.</p>'+form(s,memberPath+'/archive','','Archiver le membre','data-confirm="Archiver ce membre ?" class="member-archive-form"')+'</div></div>');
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
   if(sub)assert(admin,'Accès interdit',403);
   const c=await one('SELECT * FROM bk_campaigns WHERE id=?',id);assert(c,'Activité inexistante',404);
   if(admin&&sub==='modifier'){
    if(f){const title=pick(f,'title'),amount=num(f,'amount');assert(title&&amount>0,'Titre et montant obligatoires');await run('UPDATE bk_campaigns SET title=?,description=?,amount=?,target=?,deadline=? WHERE id=?',title,pick(f,'description'),amount,num(f,'target'),pick(f,'deadline'),id);await audit(s,'Modification cotisation',id);return go(base+'/cotisations/'+id);}
    return render('Modifier cotisation',head('Modifier la cotisation',btn(base+'/cotisations/'+id,'Retour'))+card(form(s,path,field('Titre','title',c.title,'text',true)+field('Description','description',c.description,'textarea')+field('Montant des futurs versements','amount',c.amount,'number',true)+field('Objectif','target',c.target,'number')+field('Échéance','deadline',c.deadline,'date'))));
   }
   if(admin&&sub==='supprimer'){
    assert(f,'Action invalide',405);assert(!await one('SELECT id FROM bk_payments WHERE campaign_id=? LIMIT 1',id),'Cette cotisation contient des paiements : clôturez-la pour conserver l’historique financier.',409);
    const removed=await run('DELETE FROM bk_campaigns WHERE id=? AND NOT EXISTS(SELECT 1 FROM bk_payments WHERE campaign_id=bk_campaigns.id)',id);assert(removed.meta.changes===1,'La cotisation contient désormais des paiements.',409);await audit(s,'Suppression cotisation sans versement',id);return go(base+'/cotisations');
   }
   if(f){assert(admin,'Accès interdit',403);await run('UPDATE bk_campaigns SET open=? WHERE id=?',c.open?0:1,id);await audit(s,'Ouverture / fermeture cotisation',id);return go(path)}
   const sum=await one("SELECT coalesce(sum(amount),0) n FROM bk_payments WHERE campaign_id=? AND status='confirmed'",id);
   let body=head(c.title,admin?btn(base+'/cotisations/'+id+'/modifier','Modifier')+print:'')+card('<p class="pre">'+esc(c.description)+'</p>'+detail([['Montant par versement',cash(c.amount)],['Date limite',c.deadline],['Objectif',cash(c.target)],['Collecté',cash(sum.n)],['Statut',c.open?'Ouverte':'Clôturée']]));
   if(admin){body+=card(form(s,base+'/cotisations/'+id+'/supprimer','','Supprimer la cotisation sans versement','data-confirm="Supprimer cette cotisation si elle ne contient aucun paiement ?"'));const rows=await all('SELECT p.*,m.name FROM bk_payments p JOIN bk_members m ON m.id=p.member_id WHERE campaign_id=? ORDER BY p.id DESC',id);body+=card(form(s,path,'',c.open?'Clôturer la collecte':'Rouvrir la collecte')+table(['Membre','Montant','Référence','Statut'],rows.map(p=>[esc(p.name),cash(p.amount),link('/admin/paiements/'+p.id,p.reference),esc(p.status)])))}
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
   assert(!await setting('bk:treasury:'+reference.toUpperCase()),'Cette référence est déjà enregistrée dans le journal financier.',409);await run('INSERT INTO bk_payments(member_id,kind,campaign_id,amount,reference,note) VALUES(?,?,?,?,?,?)',s.member_id,kind,cid,amount,reference,pick(f,'note'));await audit(s,'Paiement déclaré',reference);return go(base+'/paiements');
  }
  if(admin&&id&&['modifier','supprimer'].includes(sub)){
   const p=await one('SELECT * FROM bk_payments WHERE id=?',id);assert(p,'Paiement introuvable',404);
   assert(p.status==='pending','Un paiement déjà traité reste conservé pour protéger l’historique financier et l’abonnement.',409);
   if(sub==='supprimer'){assert(f,'Action invalide',405);const r=await run("DELETE FROM bk_payments WHERE id=? AND status='pending'",id);assert(r.meta.changes===1,'Paiement déjà traité',409);await audit(s,'Suppression paiement en attente',id+' / '+p.reference);return go(base+'/paiements');}
   if(f){const reference=pick(f,'reference',120);assert(reference.length>=5,'Référence invalide');assert(!await setting('bk:treasury:'+reference.toUpperCase()),'Cette référence est déjà enregistrée dans le journal financier.',409);const r=await run("UPDATE bk_payments SET reference=?,note=? WHERE id=? AND status='pending'",reference,pick(f,'note'),id);assert(r.meta.changes===1,'Paiement déjà traité',409);await audit(s,'Correction paiement en attente',id);return go(base+'/paiements/'+id);}
   return render('Modifier paiement',head('Modifier le paiement',btn(base+'/paiements/'+id,'Retour'))+card(form(s,path,field('Référence Wave','reference',p.reference,'text',true)+field('Observation','note',p.note,'textarea'))));
  }
  if(f&&admin){
   const status=pick(f,'status');assert(id&&['confirmed','refused'].includes(status),'Décision invalide');assert(chk(f,'verified')===1,'Confirmez la vérification effective du versement');
   const p=await one('SELECT * FROM bk_payments WHERE id=? AND status=\'pending\'',id);assert(p,'Paiement déjà traité');
   const r=await run("UPDATE bk_payments SET status=?,confirmed_at=datetime('now') WHERE id=? AND status='pending'",status,id);assert(r.meta.changes===1,'Paiement déjà traité');await audit(s,'Paiement '+status,id);return go(base+'/paiements/'+id);
  }
  const rows=await all('SELECT p.*,m.name,c.title campaign FROM bk_payments p JOIN bk_members m ON m.id=p.member_id LEFT JOIN bk_campaigns c ON c.id=p.campaign_id WHERE '+(admin?'1=1':'p.member_id=?')+(id?' AND p.id=?':'')+' ORDER BY p.id DESC',...(!admin?[s.member_id]:[]),...(id?[id]:[]));
  const statusLabel=x=>({pending:'En attente',confirmed:'Confirmé',refused:'Refusé'}[x]||x);
  if(id){const p=rows[0];assert(p,'Paiement introuvable',404);return render('Paiement',head('Paiement n° '+p.id,admin?print+(p.status==='pending'?btn(base+'/paiements/'+id+'/modifier','Modifier')+form(s,base+'/paiements/'+id+'/supprimer','','Supprimer','data-confirm="Supprimer cette déclaration en attente ?"'):''):'')+card(detail([['Membre',p.name],['Objet',p.campaign||(p.kind==='monthly'?'Abonnement mensuel':'Abonnement annuel')],['Montant',cash(p.amount)],['Référence Wave',p.reference],['Statut',statusLabel(p.status)],['Date',p.created],['Observation',p.note]])+(admin&&p.status==='pending'?form(s,path,checked('J’ai vérifié le compte marchand Wave et le montant reçu (ou constaté son absence / invalidité).','verified',0)+select('Décision','status',[['confirmed','Confirmer le paiement'],['refused','Refuser le paiement']]),'Valider la décision'):'')+(p.status==='confirmed'?'<p>Reçu interne BK-P-'+p.id+'</p>':'')))}
  return render('Paiements',head(admin?'Paiements Wave':'Mes paiements',admin?print:'')+card(table(['Référence','Membre','Objet','Montant','Statut'],rows.map(p=>[link(base+'/paiements/'+p.id,p.reference),esc(p.name),esc(p.campaign||(p.kind==='monthly'?'Mensuel':'Annuel')),cash(p.amount),esc(statusLabel(p.status))]))));
 }
 if(path==='/admin/histoire/article/archiver'||path==='/admin/histoire/article/restaurer'){
  assert(admin&&f,'Accès interdit',403);
  if(path.endsWith('/archiver'))await setSetting('bk:history:archived',{date:new Date().toISOString()}).run();
  else await run('DELETE FROM bk_settings WHERE key=?','bk:history:archived');
  await audit(s,'Visibilité article Histoire',path);return go('/admin/histoire');
 }
 if(path==='/admin/histoire/article'){
  assert(admin,'Accès réservé au Super Administrateur',403);
  const current=await loadHistory(),revision=await digest(current.raw??'initial');
  if(f){
   assert(equal(String(f.get('revision')||''),revision),'L’article a été modifié depuis l’ouverture de cette page. Rechargez-le avant de recommencer.',409);
   const readField=(key,max,required=true)=>{const value=String(f.get(key)||'').trim();assert((!required||value.length)&&value.length<=max,'Champ obligatoire manquant ou texte trop long : '+key);return value;};
   const data={title:readField('article_title',300),subtitle:readField('article_subtitle',500,false),sections:historyDefault.sections.map((c,i)=>({id:c.id,title:readField('section_title_'+i,300),body:readField('section_body_'+i,50000)})),updated:new Date().toISOString()};
   const value=JSON.stringify(data);assert(new TextEncoder().encode(value).length<=600000,'Texte de l’article trop volumineux.',413);
   const saved=current.raw===null?await run('INSERT OR IGNORE INTO bk_settings(key,value) VALUES(?,?)',historyKey,value):await run('UPDATE bk_settings SET value=? WHERE key=? AND value=?',value,historyKey,current.raw);
   assert(saved.meta.changes===1,'L’article a été modifié par une autre session. Rechargez la page.',409);
   await audit(s,'Publication histoire',data.title);return go(path+'?saved=1');
  }
  return render('Modifier l’histoire',historyEditor(s,current.data,revision,u.searchParams.get('saved')==='1'));
 }
 if(admin&&path==='/admin/tresorerie/journal'){
  const accounts=['Caisse principale','Caisse de solidarité','Caisse des projets','Compte Wave','Compte bancaire','Autre'];
  if(f){
   const action=pick(f,'action'),reference=pick(f,'reference',80).toUpperCase();assert(/^[A-Z0-9_-]{3,80}$/.test(reference),'Référence invalide (lettres, chiffres, tiret).');
   const key='bk:treasury:'+reference;
   if(action==='create'){
    assert(!reference.startsWith('REV-'),'Préfixe réservé aux annulations.');
    const account=pick(f,'account'),kind=pick(f,'kind'),amount=num(f,'amount'),date=pick(f,'date'),label=pick(f,'label',500);
    assert(accounts.includes(account)&&['recette','depense'].includes(kind)&&Number.isSafeInteger(amount)&&amount>0&&date&&/^\d{4}-\d{2}-\d{2}$/.test(date)&&label,'Informations financières invalides.');
    assert(!await one('SELECT id FROM bk_payments WHERE upper(reference)=?',reference),'Cette référence correspond déjà à un paiement Wave.');
    const result=await run('INSERT OR IGNORE INTO bk_settings(key,value) VALUES(?,?)',key,JSON.stringify({reference,account,kind,amount,date,label,payer:pick(f,'payer',200),method:pick(f,'method',80),status:'pending'}));
    assert(result.meta.changes===1,'Référence déjà utilisée.',409);
   }else{
    const r=censusJSON(await setting(key));assert(r.reference,'Écriture introuvable',404);
    if(action==='confirm'||action==='refuse'){
     assert(r.status==='pending','Écriture déjà contrôlée',409);
     if(action==='confirm')assert(!await one('SELECT id FROM bk_payments WHERE upper(reference)=?',reference),'Référence utilisée par Wave.');
     const old=await setting(key),result=await run('UPDATE bk_settings SET value=? WHERE key=? AND value=?',JSON.stringify({...r,status:action==='confirm'?'confirmed':'refused',reviewed:new Date().toISOString()}),key,old);assert(result.meta.changes===1,'Écriture déjà modifiée.',409);
    }else if(action==='reverse'){
     assert(r.status==='confirmed'&&!r.reversal,'Seule une écriture originale confirmée peut être annulée.');
     const reason=pick(f,'reason',500);assert(reason,'Motif obligatoire.');
     const result=await run('INSERT OR IGNORE INTO bk_settings(key,value) VALUES(?,?)','bk:treasury:REV-'+reference,JSON.stringify({...r,reference:'REV-'+reference,date:new Date().toISOString().slice(0,10),kind:r.kind==='recette'?'depense':'recette',label:'Annulation '+reference+' : '+reason,status:'confirmed',reversal:reference,reviewed:new Date().toISOString()}));assert(result.meta.changes===1,'Écriture déjà annulée.',409);
    }else throw new Err('Action invalide');
   }
   await audit(s,'Trésorerie '+action,reference);return go(path);
  }
  const manual=(await all("SELECT value FROM bk_settings WHERE key LIKE 'bk:treasury:%'")).map(r=>censusJSON(r.value)).filter(r=>r.reference);
  const wave=(await all("SELECT id,reference,amount,kind,confirmed_at,created FROM bk_payments WHERE status='confirmed'")).map(r=>({reference:r.reference,amount:r.amount,kind:'recette',account:'Compte Wave',date:String(r.confirmed_at||r.created).slice(0,10),label:'Paiement Wave · '+r.kind,status:'confirmed',wave:true}));
  const account=u.searchParams.get('account')||'',start=u.searchParams.get('debut')||'',end=u.searchParams.get('fin')||'';
  const data=[...manual,...wave].filter(r=>!account||r.account===account);
  const confirmed=data.filter(r=>r.status==='confirmed'),opening=confirmed.filter(r=>start&&r.date<start).reduce((n,r)=>n+(r.kind==='recette'?r.amount:-r.amount),0);
  const rows=data.filter(r=>(!start||r.date>=start)&&(!end||r.date<=end)).sort((a,b)=>b.date.localeCompare(a.date)),income=rows.filter(r=>r.status==='confirmed'&&r.kind==='recette').reduce((n,r)=>n+r.amount,0),expense=rows.filter(r=>r.status==='confirmed'&&r.kind==='depense').reduce((n,r)=>n+r.amount,0);
  const cols=['Référence','Date','Caisse','Libellé','Type','Montant FCFA','Statut'],values=r=>[r.reference,r.date,r.account,r.label,r.kind,r.amount,r.status];
  if(u.searchParams.get('export')==='csv'){await audit(s,'Export trésorerie','Journal');return csvResponse([cols,...rows.map(values)],'journal-tresorerie.csv');}
  const actionFor=r=>r.wave||r.reversal?'—':r.status==='pending'?form(s,path,'<input type="hidden" name="reference" value="'+esc(r.reference)+'"><button name="action" value="confirm">Valider</button><button name="action" value="refuse" class="danger">Rejeter</button>','').replace('<button></button>',''):r.status==='confirmed'&&!manual.some(v=>v.reversal===r.reference)?form(s,path,'<input type="hidden" name="action" value="reverse"><input type="hidden" name="reference" value="'+esc(r.reference)+'">'+field('Motif','reason','','text',true),'Annuler par contre-écriture'):'—';
  return render('Journal financier',head('Journal financier',btn('/admin/tresorerie','Retour')+btn(path+'?'+new URLSearchParams({...Object.fromEntries(u.searchParams),export:'csv'}),'Exporter CSV / Excel')+print)+card('<form method="get" class="formgrid">'+select('Caisse','account',[['','Toutes'],...accounts.map(a=>[a,a])],account)+field('Du','debut',start,'date')+field('Au','fin',end,'date')+'<button>Filtrer</button></form>'+detail([['Solde d’ouverture calculé',cash(opening)],['Recettes confirmées',cash(income)],['Dépenses confirmées',cash(expense)],['Solde calculé',cash(opening+income-expense)]])+'<p>Le solde reflète uniquement les écritures confirmées et les paiements Wave enregistrés dans le système, pas le solde réel du compte bancaire ou Wave. Les anciens dossiers manuels ne sont pas comptabilisés automatiquement.</p>')+card('<h2>Nouvelle écriture à valider</h2>'+form(s,path,'<input type="hidden" name="action" value="create"><div class="formgrid">'+field('Référence unique','reference','BK-'+random().slice(0,12).toUpperCase(),'text',true)+field('Date','date',new Date().toISOString().slice(0,10),'date',true)+select('Caisse','account',accounts.map(a=>[a,a]))+select('Type','kind',[['recette','Recette'],['depense','Dépense']])+field('Montant en FCFA','amount','','number',true)+field('Libellé','label','','text',true)+field('Payeur / bénéficiaire','payer')+field('Moyen de paiement','method')+'</div>','Enregistrer pour validation'))+card(table([...cols,'Actions'],rows.map(r=>[...values(r).map(esc),actionFor(r)]))));
 }
 if(!admin&&path==='/population/assistance'){
  assert(await hasCensus(s.member_id),'Un recensement validé est nécessaire.',403);
  if(f){const title=pick(f,'title',200),desc=pick(f,'description',5000);assert(title&&desc,'Précisez l’objet et votre besoin.');await run("INSERT INTO bk_records(module,title,description,member_id,status,category,date) VALUES('solidarite',?,?,?,'En attente','Demande communautaire',date('now'))",title,desc,s.member_id);await audit(s,'Demande communautaire',s.member_id);return go(path);}
  const rows=await all("SELECT id,title,date,status FROM bk_records WHERE module='solidarite' AND member_id=? AND archived=0 ORDER BY id DESC",s.member_id);
  return render('Assistance communautaire',head('Assistance communautaire')+card(form(s,path,field('Objet','title','','text',true)+field('Expliquez votre besoin','description','','textarea',true),'Transmettre la demande'))+card('<h2>Mes demandes</h2>'+table(['Référence','Objet','Date','Statut'],rows.map(r=>['BK-D-'+r.id,esc(r.title),esc(r.date),esc(r.status)]))));
 }
 if(mod==='projets'&&id&&sub==='vote'){
  assert(!admin&&parts[0]==='population'&&f&&await hasCensus(s.member_id),'Accès réservé aux personnes recensées.',403);
  const project=await one("SELECT id FROM bk_records WHERE module='projets' AND id=? AND public=1 AND member_id IS NULL AND archived=0",id);assert(project,'Projet introuvable',404);assert(censusJSON(await setting(registerMetaKey(id))).vote==='Projet à voter','Ce projet ne fait pas l’objet d’un vote.',409);
  const vote=pick(f,'vote');assert(['accord','regret'].includes(vote),'Vote invalide.');
  const result=await run('INSERT OR IGNORE INTO bk_settings(key,value) VALUES(?,?)','bk:vote:'+id+':'+s.member_id,JSON.stringify(vote));
  assert(result.meta.changes===1,'Votre vote a déjà été enregistré.',409);await audit(s,'Vote projet',id);return go('/population/projets/'+id);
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
    const meta=id==='nouveau'?{}:censusJSON(await setting(registerMetaKey(id)));for(const [key,label,type] of registerFields[mod]||[]){if(!f.has('meta_'+key))continue;const v=pick(f,'meta_'+key,12000);if(!v){delete meta[key];continue;}if(Array.isArray(type))assert(type.includes(v),'Choix invalide : '+label);if(type==='number')assert(Number.isFinite(Number(v))&&Number(v)>=0&&(key!=='avancement'||Number(v)<=100),'Valeur invalide : '+label);if(key==='gps'){const match=v.match(/^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/);assert(match&&Math.abs(Number(match[1]))<=90&&Math.abs(Number(match[2]))<=180,'Coordonnées GPS invalides.');}meta[key]=v;}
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
     await db.batch([setSetting(registerMetaKey(rid),meta),...staged.map(item=>sql('INSERT INTO bk_media(id,record_id,title,filename,mime,bytes,shared) VALUES(?,?,?,?,?,?,0)',item.id,rid,item.name,item.name,item.mime,item.bytes.length))]);
    }catch(e){
     // If metadata was not committed, remove only this request's unlinked R2 objects.
     for(const item of staged){try{if(!await one('SELECT id FROM bk_media WHERE id=?',item.id))await env.city_r2.delete(item.id)}catch(cleanup){console.error('Nettoyage média :',cleanup.message)}}
     if(recordSaved){console.error('Import dossier :',e.message);return go(base+'/'+mod+'/'+rid+'?import=error');}
     throw e;
    }
    await audit(s,'Enregistrement '+mod,title);return go(base+'/'+mod+'/'+rid+(staged.length?'?import=ok':''));
   }
   const members=await all('SELECT id,name FROM bk_members WHERE archived=0 ORDER BY name');
   const existing=id==='nouveau'?[]:await all('SELECT m.* FROM bk_media m LEFT JOIN bk_family_media fm ON fm.media_id=m.id WHERE m.record_id=? AND coalesce(fm.archived,0)=0 AND NOT EXISTS(SELECT 1 FROM bk_settings WHERE key=\'bk:media:archive:\'||m.id) ORDER BY m.created DESC,m.id',id);
   const back=base+'/'+mod+(id==='nouveau'?'':'/'+id);
   const meta=id==='nouveau'?{}:censusJSON(await setting(registerMetaKey(id)));
   const sharing=isPublic?checked('Publier sur le site public (aucune donnée privée)','public',r.public):mod==='faits'?checked('Partager ce fait dans la fiche familiale autorisée','public',r.public):'';
   const identification='<div class="record-grid"><div class="record-span2">'+field(modules[mod][1]+' *','title',r.title,'text',true)+'</div>'+field('Date','date',r.date,'date')+customOptions('Catégorie','category',registerCats[mod],r.category)+field('Lieu','location',r.location)+customOptions('Statut','status',registerStatuses[mod],r.status)+'</div>';
   const rattachement='<div class="record-grid">'+select('Membre concerné','member_id',[['','Aucun'],...members.map(m=>[m.id,m.name])],r.member_id||u.searchParams.get('member'))+field('Responsable / source','responsible',r.responsible)+field('Montant / budget (F CFA)','amount',r.amount||0,'number')+'</div>';
   const observations=field('Description, observations et détails','description',r.description,'textarea')+(sharing?'<div class="record-sharing">'+sharing+'<small>Les pièces jointes restent privées et réservées au Super Administrateur.</small></div>':'');
   const attachments='<div class="record-upload"><label for="record-documents">Sélectionner un ou plusieurs documents<input id="record-documents" name="documents" type="file" multiple accept=".pdf,.docx,.jpg,.jpeg,.png,.webp" data-record-files></label><p>PDF, Word (DOCX), JPEG, PNG ou WebP · 10 fichiers maximum · 10 Mo au total.</p><p class="record-selection" data-file-selection aria-live="polite">Aucun fichier sélectionné.</p></div>'+(existing.length?'<h3 class="existing-files-title">Documents déjà enregistrés ('+existing.length+')</h3>'+recordFiles(existing):'');
   const special=(registerFields[mod]||[]).map(([k,l,t])=>Array.isArray(t)?customOptions(l,'meta_'+k,t,meta[k]):field(l,'meta_'+k,meta[k],t||'text')).join('');
   const fields=sectionForm('01','Identification du dossier','Renseignez les informations essentielles.',identification)+sectionForm('02','Rattachement et suivi','Indiquez le membre, la source et le montant éventuel.',rattachement)+sectionForm('03','Description et confidentialité','Consignez les faits, leurs circonstances et vos observations.',observations)+(special?sectionForm('04','Informations spécifiques','Informations propres à ce registre.','<div class="record-grid">'+special+'</div>'):'')+sectionForm('05','Documents justificatifs','Les fichiers sont conservés dans les archives sécurisées.',attachments);
   return render(title,head(id==='nouveau'?'Nouveau dossier — '+title:'Modifier '+r.title,btn(back,'← Retour'))+'<div class="record-intro"><span class="tag">Registre administratif</span><p>Complétez les informations ci-dessous. Les champs marqués d’un astérisque sont obligatoires.</p></div><div class="card record-editor"><form method="post" enctype="multipart/form-data" action="'+esc(path)+'"><input type="hidden" name="csrf" value="'+esc(s.csrf)+'">'+fields+'<div class="record-footer"><span class="muted">Enregistrement sécurisé dans BOUAKRO DIGITAL</span><div class="actions">'+link(back,'Annuler','btn secondary')+'<button type="submit">Enregistrer le dossier</button></div></div></form></div>');
  }
  const conditions=admin?'':mod==='demandes'?' AND member_id=?':' AND public=1 AND member_id IS NULL';
  const params=!admin&&mod==='demandes'?[s.member_id]:[];
  if(id){
   const r=await one('SELECT * FROM bk_records WHERE module=? AND id=? AND archived=0'+conditions,mod,id,...params);assert(r,'Dossier introuvable',404);
   if(f){assert(admin&&sub==='archive','Action interdite',403);await run('UPDATE bk_records SET archived=1 WHERE id=? AND module=?',id,mod);await audit(s,'Archive '+mod,id);return go(base+'/'+mod)}
   const attachments=admin?await all('SELECT m.* FROM bk_media m LEFT JOIN bk_family_media fm ON fm.media_id=m.id WHERE m.record_id=? AND coalesce(fm.archived,0)=0 AND NOT EXISTS(SELECT 1 FROM bk_settings WHERE key=\'bk:media:archive:\'||m.id) ORDER BY m.created DESC,m.id',id):[];
   const meta=censusJSON(await setting(registerMetaKey(id)));
   let votePanel='';
   if(mod==='projets'&&r.public&&!r.member_id&&meta.vote==='Projet à voter'){
    if(admin){const votes=await all("SELECT value,count(*) n FROM bk_settings WHERE key LIKE ? GROUP BY value",'bk:vote:'+r.id+':%');votePanel=card('<h2>Consultation des recensés</h2>'+table(['Choix','Votes'],[['accord','Accord'],['regret','Regret']].map(([v,l])=>[l,String(votes.find(x=>x.value===JSON.stringify(v))?.n||0)])));}
    else if(await hasCensus(s.member_id)){const voted=await setting('bk:vote:'+r.id+':'+s.member_id);votePanel=card('<h2>Donnez votre avis</h2>'+(voted?'<p>Votre vote a été enregistré.</p>':form(s,path+'/vote','<div class="actions"><button name="vote" value="accord">Je donne mon accord</button><button name="vote" value="regret" class="secondary">Je regrette</button></div>','Voter').replace('<button>Voter</button>','')));}
   }
   const importMessage=u.searchParams.get('import')==='error'?'<div class="alert error">Le dossier a été enregistré, mais certaines pièces jointes n’ont pas pu être confirmées. Vérifiez la liste avant de réimporter.</div>':u.searchParams.get('import')==='ok'?'<div class="record-success">Dossier et documents enregistrés.</div>':'';
   return render(r.title,head(r.title,admin?btn(base+'/'+mod+'/'+id+'/modifier','Modifier')+print:'')+(admin?importMessage:'')+card(detail([['Catégorie',r.category],['Date',r.date],['Lieu',r.location],['Responsable / source',r.responsible],['Statut',r.status],['Montant',cash(r.amount)],['Référence interne','BK-D-'+r.id]])+detail((registerFields[mod]||[]).filter(([k])=>meta[k]&&(admin||['domaine','justification','objectifs','debut','fin','avancement','heure','heure_fin','programme','organisateur'].includes(k))).map(([k,l])=>[l,meta[k]]))+'<h3>Description</h3><p class="pre record-description">'+esc(r.description)+'</p>'+(admin&&r.member_id?btn(base+'/population/'+r.member_id,'Fiche du membre'):''))+votePanel+(admin?card('<div class="record-detail-head"><div><h2>Documents justificatifs</h2><p class="muted">Pièces jointes privées · '+attachments.length+' document(s)</p></div>'+btn(base+'/'+mod+'/'+id+'/modifier','+ Ajouter des documents')+'</div>'+recordFiles(attachments)):'')+(admin?card('<div class="actions">'+btn('/admin/cotisations/nouveau?activity='+id,'Créer une cotisation Wave pour cette activité')+form(s,path+'/archive','','Archiver')+'</div>'):''));
  }
  const rows=await all('SELECT * FROM bk_records WHERE module=? AND archived=0 AND (title LIKE ? OR description LIKE ?)'+conditions+' ORDER BY date DESC,id DESC',mod,'%'+q+'%','%'+q+'%',...params);
  let summary='';if(mod==='tresorerie'){const sums=await one("SELECT coalesce(sum(CASE WHEN kind='contribution' THEN amount ELSE 0 END),0) cotisations,coalesce(sum(CASE WHEN kind!='contribution' THEN amount ELSE 0 END),0) abonnements FROM bk_payments WHERE status='confirmed'");summary=card(btn('/admin/tresorerie/journal','Ouvrir le journal financier')+'<h3>Encaissements Wave confirmés</h3>'+detail([['Cotisations communautaires',cash(sums.cotisations)],['Abonnements numériques',cash(sums.abonnements)],['Total',cash(sums.cotisations+sums.abonnements)]])+'<p>Les écritures manuelles ci-dessous sont distinctes des paiements Wave.</p>')}
  const articleHidden=admin&&mod==='histoire'?!!await setting('bk:history:archived'):false;
  const articleControl=admin&&mod==='histoire'?card('<div class="history-admin-entry"><div><h2>Article principal — L’histoire de Diabo</h2><p class="muted">Modifier le texte, les titres et les 8 rubriques publiés sur la page Histoire.</p></div><div class="actions">'+btn('/admin/histoire/article','Modifier l’article')+link('/histoire','Voir la page publique','btn secondary')+form(s,'/admin/histoire/article/'+(articleHidden?'restaurer':'archiver'),'',articleHidden?'Republier':'Retirer de la page publique','data-confirm="Modifier la visibilité de l’article principal ?"')+'</div></div>'):'';
  return render(title,head(title,admin||mod==='demandes'?btn(base+'/'+mod+'/nouveau','+ Ajouter')+(admin?print:''):'')+articleControl+summary+card(search(q)+table(['Titre','Date','Catégorie','Statut','Montant'],rows.map(r=>[link(base+'/'+mod+'/'+r.id,r.title),esc(r.date),esc(r.category),esc(r.status),cash(r.amount)]))));
 }
 if(admin&&mod==='rapports'){
  const types=[['population','Population'],['recensements','Recensements'],['familles','Familles'],['paiements','Paiements'],['cotisations','Cotisations'],...Object.entries(modules).map(([k,v])=>[k,v[0]])];
  const type=u.searchParams.get('type')||'population',start=u.searchParams.get('debut')||'',end=u.searchParams.get('fin')||'';
  assert(types.some(([k])=>k===type),'Rapport invalide');
  let cols,rows,data;
  const period=(date)=>" AND (?='' OR date("+date+")>=?) AND (?='' OR date("+date+")<=?)";
  const dates=[start,start,end,end],needle='%'+q+'%';
  if(type==='population'){cols=['Matricule','Nom','Famille','Sexe','Naissance','Profession','Statut'];rows=await all("SELECT m.*,f.name family FROM bk_members m JOIN bk_families f ON f.id=m.family_id WHERE m.archived=0 AND f.archived=0 AND m.name LIKE ?"+period('m.created')+" ORDER BY f.name,m.name LIMIT 10000",needle,...dates);data=rows.map(m=>[ref(m.id),m.name,m.family,m.sex,m.birth,m.profession,m.status]);}
  else if(type==='familles'){cols=['Référence','Nom','Chef','Quartier'];rows=await all("SELECT * FROM bk_families WHERE archived=0 AND name LIKE ? ORDER BY name LIMIT 10000",needle);data=rows.map(r=>['BK-F-'+r.id,r.name,r.head,r.neighborhood]);}
  else if(type==='recensements'){cols=['Référence','Nom','Chef','Date de dépôt','Statut'];rows=await all("SELECT * FROM bk_census WHERE name LIKE ? AND NOT EXISTS(SELECT 1 FROM bk_settings WHERE key='bk:census:archive:'||bk_census.id)"+period('created')+" ORDER BY created DESC LIMIT 10000",needle,...dates);data=rows.map(r=>[censusRef(r.id),r.name,r.head,r.created,r.status]);}
  else if(type==='paiements'){cols=['Référence','Type','Montant FCFA','Statut','Date'];rows=await all("SELECT * FROM bk_payments WHERE reference LIKE ?"+period('created')+" ORDER BY created DESC LIMIT 10000",needle,...dates);data=rows.map(r=>[r.reference,r.kind,r.amount,r.status,r.created]);}
  else if(type==='cotisations'){cols=['Intitulé','Montant individuel','Objectif','Collecté confirmé','Date limite'];rows=await all("SELECT c.*,(SELECT coalesce(sum(amount),0) FROM bk_payments p WHERE p.campaign_id=c.id AND p.status='confirmed') collected FROM bk_campaigns c WHERE title LIKE ?"+period('c.created')+" ORDER BY c.id DESC LIMIT 10000",needle,...dates);data=rows.map(r=>[r.title,r.amount,r.target,r.collected,r.deadline]);}
  else{cols=['Référence','Intitulé','Date','Catégorie','Lieu','Statut','Montant FCFA'];rows=await all("SELECT * FROM bk_records WHERE module=? AND archived=0 AND title LIKE ?"+period("coalesce(nullif(date,''),created)")+" ORDER BY date DESC LIMIT 10000",type,needle,...dates);data=rows.map(r=>['BK-D-'+r.id,r.title,r.date,r.category,r.location,r.status,r.amount]);}
  const heading=type==='population'?'Registre général de population':types.find(([k])=>k===type)[1];
  if(u.searchParams.get('export')==='csv'){await audit(s,'Export rapport',type);return csvResponse([cols,...data],'bouakro-'+type+'.csv');}
  const href='/admin/rapports?'+new URLSearchParams({...Object.fromEntries(u.searchParams),type,export:'csv'});
  return render('Rapports',head(heading,btn(href,'Exporter CSV / Excel')+print)+card('<form method="get" class="formgrid">'+select('Registre','type',types,type)+field('Recherche','q',q)+field('Du','debut',start,'date')+field('Au','fin',end,'date')+'<button>Afficher le rapport</button></form><p>BOUAKRO · '+data.length+' enregistrement(s) · Limite de 10 000 lignes par rapport.'+(type==='familles'?' Le registre des familles ne comporte pas de date de création.':'')+'</p>'+table(cols,data.map(r=>r.map(esc)))));
 }
 if(admin&&mod==='parametres'&&id==='relations'){
  if(f){
   const label=pick(f,'label',100),inverse=pick(f,'inverse_label',100);assert(label&&inverse,'Renseignez le libellé et son inverse.');
   const catalog=await relationTypes();assert(!catalog.some(t=>t.labels.some(l=>norm(l)===norm(label)||norm(l)===norm(inverse))),'Type de relation déjà existant.');
   await run('INSERT INTO bk_relation_types(code,label,inverse_label) VALUES(?,?,?)','custom_'+random(),label,inverse);
   await audit(s,'Type de relation ajouté',label);return go(path);
  }
  const custom=await all('SELECT * FROM bk_relation_types ORDER BY label');
  return render('Types de relation',head('Types de relations familiales',btn('/admin/parametres','Paramètres'))+card('<h2>Ajouter un type personnalisé</h2><p>Définissez les deux libellés réciproques. Ces liens descriptifs n’accordent aucun accès supplémentaire.</p>'+form(s,path,'<div class="formgrid">'+field('Type de relation','label','','text',true)+field('Relation inverse','inverse_label','','text',true)+'</div>','Ajouter le type'))+card(table(['Type','Relation inverse'],custom.map(r=>[esc(r.label),esc(r.inverse_label)]))));
 }
 if(admin&&mod==='parametres'&&id==='mot-chef'){
  const saved=(await one('SELECT value FROM bk_settings WHERE key=?',chiefMessageKey))?.value||'';
  if(f){
   const message=pick(f,'chief_message',12000);
   assert(message,'Le message est obligatoire.');
   assert(chk(f,'confirmed'),'Confirmez que le chef du village a approuvé ce texte avant publication.');
   await run('INSERT INTO bk_settings(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value',chiefMessageKey,message);
   await audit(s,'Publication du mot du chef','Accueil public');
   return go(path+'?saved=1');
  }
  return render('Mot du chef du village',head('Mot du chef du village',btn('/admin/parametres','Paramètres')+btn('/','Voir l’accueil'))+(u.searchParams.get('saved')?'<div class="record-success">Le message a été publié sur l’accueil.</div>':'')+card('<p>Rédigez ou adaptez le message. Seul un texte approuvé par le chef du village doit être publié en son nom.</p><p><strong>Statut : </strong>'+(saved?'Message enregistré avec confirmation':'Texte initial — confirmation requise')+'</p>'+form(s,path,'<label>Texte du message<textarea name="chief_message" rows="14" maxlength="12000" required>'+esc(saved||chiefMessageDefault)+'</textarea></label><label><input class="check" type="checkbox" name="confirmed" value="1" required> Je confirme que le texte a été approuvé par le chef du village.</label>','Publier le mot du chef'))+chiefMessageSection(saved));
 }
 if(admin&&mod==='parametres'){
  if(f){assert(env.city_kv,'KV non configuré',503);await env.city_kv.put('bk:public:description',pick(f,'description'));await audit(s,'Paramètres publics','Description');return go(path)}
  return render('Paramètres',head('Paramètres du village',btn('/admin/parametres/relations','Types de relations')+btn('/admin/parametres/permissions','Permissions de modification')+btn('/admin/parametres/mot-chef','Mot du chef du village'))+card(form(s,path,field('Présentation publique','description',await env.city_kv?.get('bk:public:description')||'','textarea')))+card('<h2>Services connectés</h2>'+detail([['D1',env.city_d1?'Configuré':'Non configuré'],['KV',env.city_kv?'Configuré':'Non configuré'],['R2',env.city_r2?'Configuré':'Non configuré'],['Wave','Lien marchand fourni'],['Tarifs','1 100 F / 30 jours · 10 500 F / 365 jours']])+'<p>Les secrets et sauvegardes se gèrent depuis Cloudflare. Voir le guide fourni.</p>'));
 }
 if(admin&&mod==='audit'){
  const actor=u.searchParams.get('acteur')||'',action=u.searchParams.get('action')||'',start=u.searchParams.get('debut')||'',end=u.searchParams.get('fin')||'';
  const rows=await all("SELECT * FROM bk_audit WHERE actor LIKE ? AND action LIKE ? AND (?='' OR date(created)>=?) AND (?='' OR date(created)<=?) ORDER BY id DESC LIMIT 10000",'%'+actor+'%','%'+action+'%',start,start,end,end);
  const cols=['N°','Date','Acteur','Action','Détail'],data=rows.map(r=>[r.id,r.created,r.actor,r.action,r.detail]);
  if(u.searchParams.get('export')==='csv')return csvResponse([cols,...data],'audit-bouakro.csv');
  return render('Journal',head('Journal des opérations',btn('/admin/audit?'+new URLSearchParams({...Object.fromEntries(u.searchParams),export:'csv'}),'Exporter CSV')+print)+card('<form method="get" class="formgrid">'+field('Acteur','acteur',actor)+field('Action','action',action)+field('Du','debut',start,'date')+field('Au','fin',end,'date')+'<button>Filtrer</button></form>'+table(cols,data.map(r=>r.map(esc)))));
 }

 throw new Err('Page introuvable',404);
 }catch(e){
  const msg=e instanceof Err?e.message: /UNIQUE constraint/i.test(e.message)?'Enregistrement déjà existant.':/Cycle de filiation/.test(e.message)?'Cette relation créerait un cycle généalogique.':/no such table/i.test(e.message)?'Base D1 non initialisée : appliquez schema.sql.':'Une erreur est survenue. Vérifiez la configuration ou contactez l’administrateur.';
  if(!(e instanceof Err))console.error(e.message);
  if(censusRetry&&e instanceof Err&&[400,413,429].includes(e.status))return html(page('Recensement',censusPublic(censusRetry.token,censusRetry.values,msg,s)),e.status);
  if(loginAttemptToken&&e instanceof Err&&[401,429].includes(e.status)){
   let description='BOUAKRO, une communauté unie autour de sa mémoire, de ses traditions et de son développement.';
   try{description=await env.city_kv?.get('bk:public:description')||description}catch{}
   let chiefMessage='';try{chiefMessage=(await one('SELECT value FROM bk_settings WHERE key=?',chiefMessageKey))?.value||''}catch{}
   return html(page('Connexion',landing(loginAttemptAdmin,loginAttemptToken,description,Boolean(env.ADMIN_TOTP_SECRET),msg,normalizeMemberCode(populationIdentifier)?'':populationIdentifier,loginAttemptReturn,true,chiefMessage),'home'),e.status);
  }
  const content=head('Attention')+'<div class="alert error">'+esc(msg)+'</div>'+btn(s?'/'+s.role+'/dashboard':'/','Retour');
  return html(s?shell(s,'Attention',content,path):page('Attention',publicHeader(null,path)+'<main class="public-content">'+content+'</main>'),e.status||500);
 }
}};
