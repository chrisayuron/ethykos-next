// Rutas por grado: cada estudiante ve solo las 4 unidades de su grado; las unidades nuevas traen la semana 1 («Una historia para pensar»).
const {test}=require('node:test');const assert=require('node:assert');const fs=require('node:fs');const vm=require('node:vm');
function load(){
 const html=fs.readFileSync('estudiante.html','utf8');const script=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)][0][1];
 const store={};const el=()=>({textContent:'',innerHTML:'',style:{},classList:{add(){},remove(){},toggle(){}},querySelectorAll:()=>[],set onclick(v){}});
 const window={addEventListener(){},scrollTo(){}};
 const sandbox={console,setTimeout,clearTimeout,Promise,Date,JSON,Math,Number,String,Object,Array,Set,window,
  localStorage:{getItem:k=>k in store?store[k]:null,setItem:(k,v)=>store[k]=String(v),removeItem:k=>delete store[k]},
  document:{getElementById:()=>el(),addEventListener(){},querySelectorAll:()=>[]},firebase:{database:{ServerValue:{TIMESTAMP:{}}}}};
 vm.createContext(sandbox);vm.runInContext(fs.readFileSync('assets/unidades/semana1.js','utf8'),sandbox);
 vm.runInContext(script+';globalThis.__t={ROUTES,setStudentGrade,selectUnit,get unit(){return currentUnit},get activities(){return activities},get lessonData(){return lessonData}}',sandbox);
 return sandbox.__t;
}
test('hay 4 unidades por grado de 6.º a 11.º y 6.º P1 sigue siendo Dignidad completa',()=>{
 const t=load();
 for(const g of [6,7,8,9,10,11]){assert.equal(t.ROUTES[g].length,4,`grado ${g}`);assert.deepEqual(t.ROUTES[g].map(u=>u.period),[1,2,3,4])}
 assert.equal(t.ROUTES[6][0].topic,'Dignidad');assert.ok(t.ROUTES[6][0].activities.length>1);
});
test('el estudiante de 9.º ve su ruta y la semana 1 tiene PDF, concepto, ejemplos y 5 preguntas para el cuaderno',()=>{
 const t=load();t.setStudentGrade('9');
 assert.equal(t.unit.key,'9-1');assert.equal(t.activities.length,1);
 const d=t.lessonData[t.activities[0].id];assert.deepEqual(d.sections.map(s=>s.kind),['pdf','intro','intro','cuaderno']);
 const c=d.sections[3];assert.equal(c.questions.length,5);assert.equal(c.activityName,'UNA HISTORIA PARA PENSAR');
 t.selectUnit('9-3');assert.equal(t.unit.topic,'Excelencia');
 t.selectUnit('7-1');assert.equal(t.unit.key,'9-3','no se puede abrir una unidad de otro grado');
});
test('todas las semanas 1 enlazan un PDF existente y respetan las reglas del cuaderno',()=>{
 const t=load();const ids=new Set();
 for(const g of [6,7,8,9,10,11])for(const u of t.ROUTES[g]){if(u.key==='6-1')continue;
  assert.equal(u.activities.length,1);const a=u.activities[0];assert.ok(!ids.has(a.id));ids.add(a.id);assert.ok(a.id.length<=40&&!/[.#$\[\]\/]/.test(a.id));
  const d=u.lessonData[a.id];assert.ok(fs.existsSync(d.sections[0].src),d.sections[0].src);
  const text=JSON.stringify(d);assert.doesNotMatch(text,/opcional|no tiene nota|vers[ií]culo/i,u.key);
 }
 assert.equal(ids.size,23);
});
