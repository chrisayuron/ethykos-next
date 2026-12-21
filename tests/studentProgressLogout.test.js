// Cerrar sesión no debe borrar la copia local del progreso si la nube no confirmó el guardado.
const {test}=require('node:test');const assert=require('node:assert');const fs=require('node:fs');const vm=require('node:vm');
function load(){
 const html=fs.readFileSync('estudiante.html','utf8');const script=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)][0][1];
 const store={};const el=()=>({textContent:'',innerHTML:'',style:{},classList:{add(){},remove(){},toggle(){}},querySelectorAll:()=>[],set onclick(v){}});
 const sandbox={console:{...console,error(){}},setTimeout,clearTimeout,Promise,Date,JSON,Math,Number,String,Object,Array,Set,
  localStorage:{getItem:k=>k in store?store[k]:null,setItem:(k,v)=>store[k]=String(v),removeItem:k=>delete store[k]},
  document:{getElementById:()=>el(),addEventListener(){},querySelectorAll:()=>[]},window:{addEventListener(){},scrollTo(){}},
  firebase:{database:{ServerValue:{TIMESTAMP:{'.sv':'timestamp'}}}}};
 vm.createContext(sandbox);vm.runInContext(script+';globalThis.__t={state,startProgressSync,award,flushProgress,endProgressSync}',sandbox);
 return {t:sandbox.__t,store};
}
const ctx=ref=>({uid:'s1',institutionId:'i1',yearId:'2027',groupId:'6A',ref});
const localKeys=store=>Object.keys(store).filter(k=>k.startsWith('ethykosNext:progress'));
const denied=()=>Promise.reject(Object.assign(new Error('denied'),{code:'PERMISSION_DENIED'}));

test('conserva la copia local al cerrar sesión si la nube rechaza lectura y escritura',async()=>{
 const {t,store}=load();
 await t.startProgressSync(ctx({once:denied,set:denied}));
 t.award('meaning',20,'first');await t.flushProgress();
 await t.endProgressSync({clearLocal:true});
 assert.equal(localKeys(store).length,1);assert.equal(JSON.parse(store[localKeys(store)[0]]).xp,20);
});

test('conserva la copia local si la lectura funciona pero el guardado falla',async()=>{
 const {t,store}=load();
 await t.startProgressSync(ctx({once:async()=>({val:()=>null}),set:denied}));
 t.award('meaning',20,'first');
 await t.endProgressSync({clearLocal:true});
 assert.equal(localKeys(store).length,1);
});

test('borra la copia local al cerrar sesión cuando la nube confirmó el guardado',async()=>{
 const {t,store}=load();let saved=null;
 await t.startProgressSync(ctx({once:async()=>({val:()=>null}),set:async v=>{saved=v}}));
 t.award('meaning',20,'first');
 await t.endProgressSync({clearLocal:true});
 assert.equal(saved.xp,20);assert.equal(localKeys(store).length,0);
});
