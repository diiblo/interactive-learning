import { memo } from 'react';
import type { Task } from '../domain/tasks';
type Props = { task: Task; onToggle: (id: string) => void };
const TaskItem = memo(function TaskItem({ task, onToggle }: Props) {
  return <li className="task">
    <label>
      <input type="checkbox" checked={task.done} onChange={() => onToggle(task.id)}
        aria-label={`Terminer ${task.title}`} />
      <span className={task.done ? 'completed' : ''}>{task.title}</span>
    </label>
  </li>;
});
export default TaskItem;
