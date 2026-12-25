const REQUIRED=['tests','security','backup','configuration'];
export function evaluateRelease(checks={}) {
  const missing=REQUIRED.filter(key=>checks[key]!==true);
  return {ready:missing.length===0,missing};
}
