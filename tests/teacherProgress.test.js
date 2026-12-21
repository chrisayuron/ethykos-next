const test=require('node:test');const assert=require('node:assert/strict');
const {listTeacherProgress}=require('../lib/api/teacherProgress');
function fakeApp(data){return{database:()=>({ref:path=>({once:async()=>({val:()=>path.split('/').reduce((v,k)=>v&&v[k],data)??null})})})}}
const base=()=>({
 memberships:{t1:{schoolA:{role:'teacher',status:'active'}},s1:{schoolA:{role:'student',status:'active'}}},
 institutions:{schoolA:{profile:{name:'Colegio A',status:'active',academicYear:'2027'}}},
 institutionMembers:{schoolA:{s1:{displayName:'Ana Pérez'},s2:{displayName:'Beto Ruiz'},s3:{displayName:'Carla'}}},
 academicYears:{schoolA:{2027:{profile:{status:'active'},groups:{
  '7A':{profile:{status:'active',name:'Séptimo A',gradeLevel:'7'},teacher:{uid:'t1',status:'active'},enrollments:{s2:{status:'active'},s1:{status:'active'},s9:{status:'inactive'}}},
  '8A':{profile:{status:'active'},teacher:{uid:'otro',status:'active'},enrollments:{s3:{status:'active'}}}}}}},
 studentProgress:{schoolA:{2027:{'7A':{s1:{completed:{'historia-7-1':1766000000000},updatedAt:5,reflections:{x:{a:'privado'}}}}}}}
});
test('el docente ve solo sus grupos, con nombres y actividades completadas',async()=>{
 const [inst]=await listTeacherProgress('t1',fakeApp(base()));
 assert.equal(inst.academicYear,'2027');assert.deepEqual(inst.groups.map(g=>g.groupId),['7A']);
 const g=inst.groups[0];assert.equal(g.gradeLevel,'7');assert.deepEqual(g.students.map(s=>s.name),['Ana Pérez','Beto Ruiz']);
 assert.deepEqual(g.students[0].completed,{'historia-7-1':1766000000000});assert.deepEqual(g.students[1].completed,{});
 assert.equal(JSON.stringify(inst).includes('privado'),false,'no expone respuestas escritas');
});
test('un estudiante no puede consultar el avance',async()=>{
 await assert.rejects(()=>listTeacherProgress('s1',fakeApp(base())),e=>e.status===403);
});
test('el administrador global ve todos los grupos activos',async()=>{
 const [inst]=await listTeacherProgress('8mheoQqcekSQkpK5S8qTonUWKt83',fakeApp(base()));
 assert.deepEqual(inst.groups.map(g=>g.groupId),['7A','8A']);assert.equal(inst.groups[1].gradeLevel,'8');
});
