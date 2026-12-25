import {STATUSES,selectTasks,countByStatus} from './board.mjs';
const LABELS={todo:'À faire',doing:'En cours',done:'Terminé'};
function el(tag,className='',text=''){
  const node=document.createElement(tag);if(className)node.className=className;
  node.textContent=text;return node;
}
export function renderBoard(container,tasks,query,bus){
  const counts=countByStatus(tasks);
  container.replaceChildren();
  for(const status of STATUSES){
    const column=el('section','column');column.dataset.status=status;
    column.setAttribute('aria-label',LABELS[status]);
    const head=el('div','column-head');
    head.append(el('h2','',LABELS[status]),el('span','count',String(counts[status])));
    column.append(head);
    const cards=el('div','cards');
    const shown=selectTasks(tasks,status,query);
    if(shown.length===0)cards.append(el('p','empty',query?'Aucun résultat':'Aucune tâche'));
    for(const task of shown){
      const card=el('article','card');card.draggable=true;card.dataset.id=task.id;
      card.addEventListener('dragstart',e=>{e.dataTransfer.setData('text/plain',task.id);e.dataTransfer.effectAllowed='move';});
      const heading=el('h3','',task.title);
      const actions=el('div','card-actions');
      const select=document.createElement('select');
      select.setAttribute('aria-label',`Déplacer ${task.title}`);
      for(const optionStatus of STATUSES){const opt=document.createElement('option');opt.value=optionStatus;opt.textContent=LABELS[optionStatus];select.append(opt);}
      select.value=task.status;
      select.addEventListener('change',()=>bus.emit('move',{id:task.id,status:select.value}));
      const del=el('button','delete','Supprimer');del.type='button';
      del.setAttribute('aria-label',`Supprimer ${task.title}`);
      del.addEventListener('click',()=>bus.emit('remove',{id:task.id,title:task.title}));
      actions.append(select,del);card.append(heading,actions);cards.append(card);
    }
    column.append(cards);
    column.addEventListener('dragover',e=>{e.preventDefault();column.classList.add('drop-target');});
    column.addEventListener('dragleave',e=>{if(!column.contains(e.relatedTarget))column.classList.remove('drop-target');});
    column.addEventListener('drop',e=>{
      e.preventDefault();column.classList.remove('drop-target');
      const id=e.dataTransfer.getData('text/plain');if(id)bus.emit('move',{id,status});
    });
    container.append(column);
  }
}
