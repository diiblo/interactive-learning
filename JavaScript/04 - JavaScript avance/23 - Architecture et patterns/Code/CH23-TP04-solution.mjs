export function createStore(reducer,initialState) {
  let state=initialState;
  const subscribers=new Set();
  return {
    getState:()=>state,
    dispatch(action){state=reducer(state,action);for(const callback of [...subscribers])callback(state);return state;},
    subscribe(callback){subscribers.add(callback);return ()=>subscribers.delete(callback);}
  };
}
