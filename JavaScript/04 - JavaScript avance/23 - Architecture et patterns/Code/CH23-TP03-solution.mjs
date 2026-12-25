export function createEventBus() {
  const handlers=new Map();
  return {
    on(event,callback){
      if(!handlers.has(event)) handlers.set(event,new Set());
      handlers.get(event).add(callback);
      return ()=>handlers.get(event)?.delete(callback);
    },
    emit(event,payload){ for(const callback of [...(handlers.get(event)??[])]) callback(payload); }
  };
}
