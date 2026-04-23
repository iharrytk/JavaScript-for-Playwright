// script.js - starter script

console.log('Hello from script.js');

export function greet(name) {
  return `Hello, ${name}!`;
}

// If run directly with Node.js, demonstrate the greet function
if (typeof require !== 'undefined' && require.main === module) {
  console.log(greet('World'));
}
