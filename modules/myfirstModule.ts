console.log("Hello World");
function greeter(person: string): string {
  return `Hello, ${person}!`;
}

const user: string = "TypeScript Learner";
console.log(greeter(user));


export function add(a: number, b: number): number {
  return a + b;
}