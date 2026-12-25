function executerOperation(a, b, operation) {
  if (typeof operation !== "function") throw new TypeError("Callback attendu");
  return operation(a, b);
}
function addition(a, b) { return a + b; }
function multiplication(a, b) { return a * b; }
console.log(executerOperation(5, 3, addition));
console.log(executerOperation(5, 3, multiplication));
