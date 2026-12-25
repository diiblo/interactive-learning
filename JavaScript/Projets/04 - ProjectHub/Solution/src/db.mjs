import { DatabaseSync } from 'node:sqlite';
import { randomBytes,scryptSync,timingSafeEqual } from 'node:crypto';

function hashPassword(password,salt=randomBytes(16).toString('hex')) {
  if(typeof password!=='string'||password.length<12) throw new Error('Mot de passe de démonstration : 12 caractères minimum');
  return `${salt}:${scryptSync(password,salt,64).toString('hex')}`;
}
function passwordMatches(password,stored) {
  if(typeof password!=='string')return false;
  const [salt,expected]=stored.split(':');
  const candidate=scryptSync(password,salt,64);
  return timingSafeEqual(candidate,Buffer.from(expected,'hex'));
}
export function createDatabase(file=':memory:',seedUsers=[]) {
  const db=new DatabaseSync(file);
  db.exec(`PRAGMA foreign_keys=ON;
    CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY,username TEXT UNIQUE NOT NULL,password_hash TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS projects(id INTEGER PRIMARY KEY, owner_id INTEGER NOT NULL REFERENCES users(id), name TEXT NOT NULL CHECK(length(trim(name)) BETWEEN 2 AND 80));
    CREATE TABLE IF NOT EXISTS tasks(id INTEGER PRIMARY KEY, project_id INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE, title TEXT NOT NULL CHECK(length(trim(title)) BETWEEN 2 AND 100), status TEXT NOT NULL DEFAULT 'todo' CHECK(status IN ('todo','doing','done')));`);
  const createUser=db.prepare('INSERT OR IGNORE INTO users(username,password_hash) VALUES(?,?)');
  for(const user of seedUsers) {
    if(typeof user.username!=='string'|| !/^[a-z0-9_-]{3,32}$/.test(user.username)) throw Error('Identifiant invalide');
    createUser.run(user.username,hashPassword(user.password));
  }
  const q={
    user:db.prepare('SELECT id,username,password_hash FROM users WHERE username=?'),
    projects:db.prepare('SELECT id,name FROM projects WHERE owner_id=? ORDER BY id DESC'),
    addProject:db.prepare('INSERT INTO projects(owner_id,name) VALUES(?,?)'),
    project:db.prepare('SELECT id,owner_id,name FROM projects WHERE id=?'),
    tasks:db.prepare('SELECT id,project_id,title,status FROM tasks WHERE project_id=? ORDER BY id DESC'),
    addTask:db.prepare('INSERT INTO tasks(project_id,title) VALUES(?,?)'),
    task:db.prepare('SELECT t.*,p.owner_id FROM tasks t JOIN projects p ON p.id=t.project_id WHERE t.id=?'),
    updateTask:db.prepare('UPDATE tasks SET status=? WHERE id=?'),
    deleteProject:db.prepare('DELETE FROM projects WHERE id=?'),
  };
  return {
    db,
    authenticate(username,password){const user=q.user.get(username);return user&&passwordMatches(password,user.password_hash)?{id:user.id,username:user.username}:null;},
    listProjects(userId){return q.projects.all(userId);},
    addProject(userId,name){return Number(q.addProject.run(userId,name).lastInsertRowid);},
    findProject(id){return q.project.get(id)??null;},
    listTasks(projectId){return q.tasks.all(projectId);},
    addTask(projectId,title){return Number(q.addTask.run(projectId,title).lastInsertRowid);},
    findTask(id){return q.task.get(id)??null;},
    updateTask(id,status){q.updateTask.run(status,id);},
    deleteProject(id){q.deleteProject.run(id);},
    close(){db.close()}
  };
}
