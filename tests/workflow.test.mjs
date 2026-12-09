import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import fs from 'node:fs';
import worker from '../public/_worker.js';
const db=new DatabaseSync(':memory:');db.exec(fs.readFileSync(new URL('../schema.sql',import.meta.url),'utf8'));
const D1={prepare(q){return {bind(...v){const st=db.prepare(q);return {first:async()=>st.get(...v),all:async()=>({results:st.all(...v)}),run:async()=>{const r=st.run(...v);return {meta:{changes:Number(r.changes),last_row_id:Number(r.lastInsertRowid)}}}}}}},async batch(st){return Promise.all(st.map(s=>s.run()))}};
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
 assert.equal((await req('/admin/familles',admin,{csrf:'bad',name:'Invalid',head:'Invalid'},null)).status,403);
 r=await req('/admin/familles',admin,{csrf:a,name:'Famille Test',head:'Chef Test'},null);assert.equal(r.status,303);
 const codes=[];for(const name of ['Parent Test','Enfant Test','Tiers Test']){r=await req('/admin/population/nouveau',admin,{csrf:a,name,family_id:'1',consent:'1',status:'Vivant'});assert.equal(r.status,200);codes.push((await r.text()).match(/<h2>([a-f0-9]{32})<\/h2>/)[1])}
 assert.equal(db.prepare('select count(*) n from bk_members').get().n,3);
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
