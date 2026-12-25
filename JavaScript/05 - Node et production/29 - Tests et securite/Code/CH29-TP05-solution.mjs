export function canAccessProject(user,project,action) {
  if(!user||!project||!Number.isInteger(user.id)) return false;
  const owner=project.ownerId===user.id;
  const member=Array.isArray(project.memberIds)&&project.memberIds.includes(user.id);
  if(action==='read') return owner||member;
  if(action==='write'||action==='delete') return owner;
  return false;
}
