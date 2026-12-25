export function createStorageAdapter(storage,key='board') {
  return {
    read(fallback){try {const raw=storage.getItem(key);return raw===null?fallback:JSON.parse(raw);}catch{return fallback;}},
    write(value){storage.setItem(key,JSON.stringify(value));}
  };
}
