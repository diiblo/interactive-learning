export function createRepository(seed=[]) {
  const records=new Map(seed.map(task=>[task.id,structuredClone(task)]));
  return {
    all:()=>[...records.values()].map(task=>structuredClone(task)),
    save(task){ if(!task?.id) throw new Error('id requis'); records.set(task.id,structuredClone(task)); }
  };
}
