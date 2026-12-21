// Avance de los estudiantes para la vista del profesor: solo los grupos asignados al docente
// (el administrador global ve todos los grupos activos). Devuelve únicamente qué actividades completó cada estudiante.
const {listActiveInstitutionContexts,httpError}=require('./accessControl');
const GRADE=/^(6|7|8|9|10|11)/;

function completedMap(p){
  const c=p&&p.completed,out={};
  if(Array.isArray(c))c.forEach(id=>{if(typeof id==='string')out[id]=true;});
  else if(c&&typeof c==='object')for(const[k,v]of Object.entries(c))if(v)out[k]=typeof v==='number'?v:true;
  return out;
}

async function listTeacherProgress(uid,app){
  const db=app.database();
  const contexts=(await listActiveInstitutionContexts(uid,app)).filter(c=>c.role==='teacher'||c.role==='global_admin');
  if(!contexts.length)throw httpError(403,'TEACHER_REQUIRED','Esta vista es solo para docentes con grupos asignados.');
  const result=[];
  for(const ctx of contexts){
    const id=ctx.institutionId;
    let yearId=ctx.institution.academicYear;
    if(ctx.role==='global_admin'){const p=(await db.ref(`institutions/${id}/profile`).once('value')).val()||{};yearId=String(p.activeAcademicYearId||p.academicYear||'').trim();}
    if(!yearId||/[.#$\[\]/]/.test(yearId))continue;
    const year=(await db.ref(`academicYears/${id}/${yearId}`).once('value')).val()||{};
    if(year.profile&&year.profile.status&&year.profile.status!=='active')continue;
    const members=(await db.ref(`institutionMembers/${id}`).once('value')).val()||{};
    const groups=[];
    for(const[groupId,g]of Object.entries(year.groups||{})){
      if(!g||g.profile?.status!=='active')continue;
      if(ctx.role==='teacher'&&!(g.teacher?.uid===uid&&g.teacher?.status==='active'))continue;
      const progress=(await db.ref(`studentProgress/${id}/${yearId}/${groupId}`).once('value')).val()||{};
      const students=Object.entries(g.enrollments||{}).filter(([,e])=>e&&e.status==='active').map(([sid])=>{
        const m=members[sid]||{},p=progress[sid]||{};
        return{uid:sid,name:m.displayName||m.name||m.documentId||'Estudiante',completed:completedMap(p),updatedAt:typeof p.updatedAt==='number'?p.updatedAt:null};
      }).sort((a,b)=>a.name.localeCompare(b.name,'es'));
      const gradeLevel=String(g.profile?.gradeLevel||'').trim()||groupId.match(GRADE)?.[1]||'';
      groups.push({groupId,name:g.profile?.name||groupId,gradeLevel,students});
    }
    groups.sort((a,b)=>Number(a.gradeLevel)-Number(b.gradeLevel)||a.groupId.localeCompare(b.groupId));
    result.push({institutionId:id,institutionName:ctx.institution.name,academicYear:yearId,role:ctx.role,groups});
  }
  return result;
}
module.exports={listTeacherProgress};
