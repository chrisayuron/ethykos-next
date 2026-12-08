const {test,before,after}=require('node:test');
const fs=require('node:fs');
const {initializeTestEnvironment,assertSucceeds,assertFails}=require('@firebase/rules-unit-testing');
const {ref,set,get}=require('firebase/database');
const rules=fs.readFileSync('database.rules.json','utf8');
let env;
const adminUid='8mheoQqcekSQkpK5S8qTonUWKt83';
const ids={admin:adminUid,legacyAdmin:'legacyInstAdminA',teacher:'teacherA',student:'studentA',other:'studentB',outsider:'outsider',teacherB:'teacherB'};
before(async()=>{
 env=await initializeTestEnvironment({projectId:'demo-ethykos-next',database:{host:'127.0.0.1',port:9000,rules}});
 await env.withSecurityRulesDisabled(async ctx=>{
  const db=ctx.database();
  await set(ref(db,'institutions/instA/profile'),{name:'Institución A',status:'active',academicYear:'2026',activeAcademicYearId:'2026'});
  await set(ref(db,'institutions/instB/profile'),{name:'Institución B',status:'active',academicYear:'2026',activeAcademicYearId:'2026'});
  const memberships={};
  memberships[`memberships/${ids.legacyAdmin}/instA`]={role:'institution_admin',status:'active'};
  memberships[`memberships/${ids.teacher}/instA`]={role:'teacher',status:'active'};
  memberships[`memberships/${ids.student}/instA`]={role:'student',status:'active'};
  memberships[`memberships/${ids.other}/instA`]={role:'student',status:'active'};
  memberships[`memberships/${ids.teacherB}/instB`]={role:'teacher',status:'active'};
  await Promise.all(Object.entries(memberships).map(([p,v])=>set(ref(db,p),v)));
  await set(ref(db,'academicYears/instA/2026/profile'),{name:'2026',status:'active'});
  await set(ref(db,'academicYears/instA/2026/groups/6C/profile'),{name:'6C',status:'active'});
  await set(ref(db,'academicYears/instA/2026/groups/6C/teacher'),{uid:'teacherA',status:'active'});
  await set(ref(db,'academicYears/instA/2026/groups/6C/enrollments/studentA'),{status:'active'});
  await set(ref(db,'academicYears/instA/2026/courses/course6/profile'),{name:'Sexto',gradeLevel:'6',status:'active'});
  await set(ref(db,'academicYears/instA/2026/courses/course6/groups/6A/profile'),{name:'6A',status:'active'});
  await set(ref(db,'academicYears/instA/2026/courses/course6/groups/6B/profile'),{name:'6B',status:'active'});
  await set(ref(db,'academicYears/instA/2026/courses/course6/groups/6A/teachers/teacherA'),{status:'active'});
  await set(ref(db,'academicYears/instA/2026/courses/course6/groups/6A/enrollments/studentA'),{status:'active'});
  await set(ref(db,'institutionAssignments/instA/asg1'),{academicYearId:'2026',courseId:'course6',groupId:'6A'});
  await set(ref(db,'learningRecords/instA/studentA/asg1'),{sessions:{s1:{score:80}}});
 });
});
after(async()=>{await env.cleanup();});
const ctx=uid=>env.authenticatedContext(uid,{email_verified:true}).database();
test('administrador global puede leer y gestionar años académicos',async()=>{
 const db=ctx(ids.admin);
 await assertSucceeds(get(ref(db,'academicYears/instA/2026/profile')));
 await assertSucceeds(set(ref(db,'academicYears/instA/2026/courses/course7/profile'),{name:'Séptimo',gradeLevel:'7',status:'active'}));
 await assertSucceeds(get(ref(db,'academicYears/instB/2026/profile')));
});
test('el antiguo rol institution_admin ya no concede permisos administrativos',async()=>{
 const db=ctx(ids.legacyAdmin);
 await assertFails(get(ref(db,'academicYears/instA/2026/profile')));
 await assertFails(set(ref(db,'academicYears/instA/2026/courses/course7/profile'),{name:'Séptimo',gradeLevel:'7',status:'active'}));
});
test('docente lee estructura institucional asignada pero no crea cursos',async()=>{
 const db=ctx(ids.teacher);
 await assertSucceeds(get(ref(db,'academicYears/instA/2026/courses/course6/groups/6A/profile')));
 await assertFails(get(ref(db,'academicYears/instA/2026/courses/course6/groups/6B/profile')));
 await assertFails(set(ref(db,'academicYears/instA/2026/courses/course7/profile'),{name:'Intruso',status:'active'}));
 await assertFails(get(ref(db,'academicYears/instB/2026/profile')));
});
test('estudiante lee su institución y no puede escribir cursos ni progreso directamente',async()=>{
 const db=ctx(ids.student);
 await assertSucceeds(get(ref(db,'academicYears/instA/2026/courses/course6/groups/6A/profile')));
 await assertFails(set(ref(db,'academicYears/instA/2026/courses/course7/profile'),{name:'Intruso',status:'active'}));
 await assertFails(set(ref(db,'learningRecords/instA/studentA/asg1/sessions/s1'),{score:100}));
});
test('un estudiante no puede leer progreso de otro estudiante',async()=>{
 const db=ctx(ids.student);
 await assertFails(get(ref(db,'learningRecords/instA/studentB/asg1')));
});
test('un usuario de otra institución no puede leer datos académicos de la institución A',async()=>{
 const db=ctx(ids.teacherB);
 await assertFails(get(ref(db,'academicYears/instA/2026/courses/course6/profile')));
 await assertFails(get(ref(db,'learningRecords/instA/studentA/asg1')));
});

test('docente y estudiante acceden al grupo del modelo académico directo solo cuando están asignados',async()=>{
 const teacher=ctx(ids.teacher);
 await assertSucceeds(get(ref(teacher,'academicYears/instA/2026/profile')));
 await assertSucceeds(get(ref(teacher,'academicYears/instA/2026/groups/6C/profile')));
 await assertSucceeds(get(ref(teacher,'academicYears/instA/2026/groups/6C/enrollments/studentA')));
 const student=ctx(ids.student);
 await assertSucceeds(get(ref(student,'academicYears/instA/2026/groups/6C/profile')));
 await assertSucceeds(get(ref(student,'academicYears/instA/2026/groups/6C/enrollments/studentA')));
 await assertFails(get(ref(student,'academicYears/instA/2026/groups/6C/enrollments/studentB')));
 await env.withSecurityRulesDisabled(async adminCtx=>{await set(ref(adminCtx.database(),'academicYears/instA/2026/profile/status'),'closed');});
 await assertFails(get(ref(student,'academicYears/instA/2026/groups/6C/profile')));
 await assertFails(get(ref(student,'academicYears/instA/2026/courses/course6/groups/6A/profile')));
});

// ===== Progreso del estudiante: studentProgress/{institución}/{año}/{grupo}/{uid} =====
const pinStudent=(uid,institutionId='instA')=>env.authenticatedContext(uid,{role:'student',institutionId}).database();
const {serverTimestamp}=require('firebase/database');
const progressPath=(uid='studentP',group='6P',year='2027')=>`studentProgress/instP/${year}/${group}/${uid}`;
const validProgress=()=>({schemaVersion:1,updatedAt:serverTimestamp(),xp:40,completed:{meaning:1765000000000,choices:1765000100000},badges:{first:true},reflections:{commitment:{action:'Invitaré a participar a un compañero',obstacle:'La pena',evidence:'Lo comentaré en clase',savedAt:'2026-12-08T10:00:00.000Z'}},lessonProgress:{meaning:{step:2,selected:1,answered:true,stepStates:{0:{answered:false},2:{selected:1,answered:true}}}}});
async function seedProgressWorld(){
 await env.withSecurityRulesDisabled(async adminCtx=>{
  const db=adminCtx.database();
  await set(ref(db,'institutions/instP/profile'),{name:'Institución P',status:'active',academicYear:'2027',activeAcademicYearId:'2027'});
  await set(ref(db,'memberships/studentP/instP'),{role:'student',status:'active'});
  await set(ref(db,'memberships/studentQ/instP'),{role:'student',status:'active'});
  await set(ref(db,'memberships/teacherP/instP'),{role:'teacher',status:'active'});
  await set(ref(db,'memberships/teacherQ/instP'),{role:'teacher',status:'active'});
  await set(ref(db,'academicYears/instP/2027'),{profile:{name:'2027',status:'active'},groups:{
   '6P':{profile:{name:'6P',status:'active'},teacher:{uid:'teacherP',status:'active'},enrollments:{studentP:{status:'active'},studentQ:{status:'active'}}},
   '7P':{profile:{name:'7P',status:'active'},teacher:{uid:'teacherQ',status:'active'},enrollments:{}}}});
  await set(ref(db,progressPath('studentQ')),{schemaVersion:1,updatedAt:1765000000000,xp:20});
 });
}
test('estudiante con PIN guarda y lee su propio progreso en su grupo y año activo',async()=>{
 await seedProgressWorld();
 const db=pinStudent('studentP','instP');
 await assertSucceeds(set(ref(db,progressPath()),validProgress()));
 await assertSucceeds(get(ref(db,progressPath())));
});
test('estudiante no lee ni escribe progreso ajeno, de otro grupo, de otro año o de otra institución',async()=>{
 await seedProgressWorld();
 const db=pinStudent('studentP','instP');
 await assertFails(get(ref(db,progressPath('studentQ'))));
 await assertFails(set(ref(db,progressPath('studentQ')),validProgress()));
 await assertFails(set(ref(db,progressPath('studentP','7P')),validProgress()));
 await assertFails(set(ref(db,progressPath('studentP','6P','2026')),validProgress()));
 await assertFails(get(ref(db,'studentProgress/instP/2027/6P')));
 await assertFails(set(ref(pinStudent('studentP','instA'),progressPath()),validProgress()));
});
test('las reglas rechazan progreso con estructura o valores no válidos',async()=>{
 await seedProgressWorld();
 const db=pinStudent('studentP','instP');
 await assertFails(set(ref(db,progressPath()),{...validProgress(),updatedAt:1}));
 await assertFails(set(ref(db,progressPath()),{...validProgress(),xp:-5}));
 await assertFails(set(ref(db,progressPath()),{...validProgress(),score:100}));
 await assertFails(set(ref(db,progressPath()),{...validProgress(),badges:{first:'sí'}}));
 await assertFails(set(ref(db,progressPath()),{...validProgress(),reflections:{commitment:{action:'x'.repeat(2001),savedAt:'2026'}}}));
 {const {schemaVersion,...sinVersion}=validProgress();await assertFails(set(ref(db,progressPath()),sinVersion));}
 await assertFails(set(ref(db,progressPath()),null));
});
test('las reflexiones aceptan campos libres por actividad: textos, números y listas de índices',async()=>{
 await seedProgressWorld();
 const db=pinStudent('studentP','instP');
 await assertSucceeds(set(ref(db,progressPath()),{...validProgress(),reflections:{digital:{ownWords:'Respeto en línea',beforeSharing:'Pregunto antes de publicar'},habits:{selected:[0,2,3]},priceGame:{openedAt:1765000000000}}}));
 await assertFails(set(ref(db,progressPath()),{...validProgress(),reflections:{habits:{selected:{0:{nested:true}}}}}));
 await assertFails(set(ref(db,progressPath()),{...validProgress(),reflections:{digital:{['x'.repeat(41)]:'campo demasiado largo'}}}));
});
test('docente del grupo lee el progreso del grupo pero no lo modifica; otro docente no lo lee',async()=>{
 await seedProgressWorld();
 const teacher=ctx('teacherP');
 await assertSucceeds(get(ref(teacher,'studentProgress/instP/2027/6P')));
 await assertSucceeds(get(ref(teacher,progressPath('studentQ'))));
 await assertFails(set(ref(teacher,progressPath('studentQ')),validProgress()));
 await assertFails(get(ref(ctx('teacherQ'),'studentProgress/instP/2027/6P')));
});
test('administrador global lee y gestiona todo el progreso',async()=>{
 await seedProgressWorld();
 const db=ctx(ids.admin);
 await assertSucceeds(get(ref(db,'studentProgress')));
 await assertSucceeds(set(ref(db,progressPath('studentQ')),null));
});
test('al desactivar la matrícula o cerrar el año el estudiante pierde acceso a su progreso',async()=>{
 await seedProgressWorld();
 const db=pinStudent('studentP','instP');
 await env.withSecurityRulesDisabled(async a=>{await set(ref(a.database(),'academicYears/instP/2027/groups/6P/enrollments/studentP/status'),'inactive');});
 await assertFails(get(ref(db,progressPath())));
 await assertFails(set(ref(db,progressPath()),validProgress()));
 await seedProgressWorld();
 await env.withSecurityRulesDisabled(async a=>{await set(ref(a.database(),'academicYears/instP/2027/profile/status'),'closed');});
 await assertFails(set(ref(db,progressPath()),validProgress()));
 await env.withSecurityRulesDisabled(async a=>{const adb=a.database();await set(ref(adb,'memberships/studentP/instP/status'),'inactive');await set(ref(adb,'academicYears/instP/2027/profile/status'),'active');});
 await assertFails(set(ref(db,progressPath()),validProgress()));
});
