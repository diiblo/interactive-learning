import {createTask,addTask,moveTask,removeTask} from './board.mjs';
import {createBrowserStorage} from './storage.mjs';
import {createEventBus} from './events.mjs';
import {renderBoard} from './ui.mjs';

const board=document.querySelector('#board');
const form=document.querySelector('#add-form');
const titleInput=document.querySelector('#title');
const searchInput=document.querySelector('#search');
const message=document.querySelector('#message');
const total=document.querySelector('#total');
const storage=createBrowserStorage();
const bus=createEventBus();
let tasks=storage.load();

function inform(text,error=false){message.textContent=text;message.classList.toggle('error',error);}
function redraw(){
  renderBoard(board,tasks,searchInput.value,bus);
  total.textContent=`${tasks.length} tâche${tasks.length>1?'s':''}`;
  if(!storage.save(tasks))inform('Stockage indisponible : modifications non conservées après fermeture.',true);
}
function commit(change){
  try {tasks=change(tasks);inform('Tableau mis à jour.');redraw();}
  catch(error){inform(error.message,true);redraw();}
}
form.addEventListener('submit',e=>{
  e.preventDefault();
  const title=titleInput.value;
  const id=crypto.randomUUID();
  commit(state=>addTask(state,createTask(id,title)));
  if(message.classList.contains('error')===false){form.reset();titleInput.focus();}
});
searchInput.addEventListener('input',redraw);
bus.on('move',({id,status})=>commit(state=>moveTask(state,id,status)));
bus.on('remove',({id,title})=>{
  if(window.confirm(`Supprimer « ${title} » ?`))commit(state=>removeTask(state,id));
});
redraw();
