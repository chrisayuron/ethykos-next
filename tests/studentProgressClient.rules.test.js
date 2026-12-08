// Prueba el código real de estudiante.html (guardado/carga/migración del progreso) contra el emulador de RTDB.
const {test,before,after}=require('node:test');const assert=require('node:assert');const fs=require('node:fs');const vm=require('node:vm');
const {initializeTestEnvironment,assertSucceeds}=require('@firebase/rules-unit-testing');const {ref,set,get,serverTimestamp}=require('firebase/database');
const html=fs.readFileSync('estudiante.html','utf8');const script=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)][0][1];
const store={};const el=()=>({textContent:'',innerHTML:'',style:{},classList:{add(){},remove(){},toggle(){}},set onclick(v){}});
const sandbox={console,setTimeout,clearTimeout,Promise,Date,JSON,Math,Number,String,Object,Array,Set,
 localStorage:{getItem:k=>k in store?store[k]:null,setItem:(k,v)=>store[k]=String(v),removeItem:k=>delete store[k]},
 document:{getElementById:()=>el(),addEventListener(){},querySelectorAll:()=>[]},window:{addEventListener(){},scrollTo(){}},
 firebase:{database:{ServerValue:{TIMESTAMP:{'.sv':'timestamp'}}}}};
vm.createContext(sandbox);vm.runInContext(script+';globalThis.__t={state,startProgressSync,progressForDb,award,save,flushProgress,endProgressSync}',sandbox);
const t=sandbox.__t;let env;
before(async()=>{env=await initializeTestEnvironment({projectId:'demo-ethykos-next',database:{host:'127.0.0.1',port:9000,rules:fs.readFileSync('database.rules.json','utf8')}});
 await env.withSecurityRulesDisabled(async a=>{const db=a.database();await set(ref(db,'institutions/i1/profile'),{status:'active',activeAcademicYearId:'2027'});await set(ref(db,'memberships/s1/i1'),{role:'student',status:'active'});await set(ref(db,'academicYears/i1/2027'),{profile:{status:'active'},groups:{'6A':{profile:{status:'active'},enrollments:{s1:{status:'active'}}}}});});});
after(()=>env.cleanup());
test('migra progreso antiguo, lo sube con formato válido y lo recupera en otro dispositivo',async()=>{
 store.ethykosNextDemo=JSON.stringify({xp:20,completed:['meaning'],badges:['first'],reflections:{},lessonProgress:{meaning:{step:3,selected:1,answered:true,stepStates:[{selected:null,answered:false},null,null,{selected:1,answered:true}]}}});
 const db=env.authenticatedContext('s1',{role:'student',institutionId:'i1'}).database();const r=ref(db,'studentProgress/i1/2027/6A/s1');
 const compatRef={once:async()=>{const v=(await get(r)).val();return{val:()=>v}},set:v=>{const x=JSON.parse(JSON.stringify(v));x.updatedAt=serverTimestamp();return set(r,x)}};
 await t.startProgressSync({uid:'s1',institutionId:'i1',yearId:'2027',groupId:'6A',ref:compatRef});
 assert.equal(store.ethykosNextDemo,undefined,'clave antigua eliminada tras subir');
 t.state.reflections.commitment={action:'Incluir a alguien',obstacle:'pena',evidence:'clase',savedAt:new Date().toISOString()};t.state.reflections.habits={selected:[0,2,3],note:'Saludar a todos'};t.state.reflections.priceGame={openedAt:1765000000000};t.award('choices',20,'first');
 await t.flushProgress();await new Promise(r=>setTimeout(r,800));await t.flushProgress();
 const remote=(await get(r)).val();assert.equal(remote.xp,40);assert.deepEqual(Object.keys(remote.completed).sort(),['choices','meaning']);assert.equal(remote.reflections.commitment.action,'Incluir a alguien');assert.deepEqual(remote.reflections.habits.selected,[0,2,3]);assert.equal(remote.reflections.priceGame.openedAt,1765000000000);
 await t.endProgressSync({clearLocal:true});assert.equal(Object.keys(store).filter(k=>k.startsWith('ethykosNext:progress')).length,0);
 // "otro dispositivo": estado vacío, sin copia local
 Object.assign(t.state,{xp:0,completed:[],completedAt:{},badges:[],reflections:{},lessonProgress:{}});
 await t.startProgressSync({uid:'s1',institutionId:'i1',yearId:'2027',groupId:'6A',ref:compatRef});
 assert.equal(t.state.xp,40);assert.deepEqual([...t.state.completed],['meaning','choices']);assert.equal(t.state.lessonProgress.meaning.stepStates[3].selected,1);assert.deepEqual([...t.state.reflections.habits.selected],[0,2,3]);
});
