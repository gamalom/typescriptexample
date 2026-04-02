import { QuizQuestion } from "../types";

export const easyQuestions: QuizQuestion[] = [
  {
    id: 1,
    question:
      "What is the correct way to declare a variable with a string type in TypeScript?",
    options: [
      "let name: string = 'John';",
      "let name: String = 'John';",
      "let string name = 'John';",
      "string let name = 'John';",
    ],
    correctAnswer: 0,
    explanation:
      "In TypeScript, we use lowercase 'string' for type annotations. The syntax is: let variableName: type = value;",
    difficulty: "easy",
    category: "Basics",
  },
  {
    id: 2,
    question: "Which of the following is NOT a primitive type in TypeScript?",
    options: ["string", "number", "array", "boolean"],
    correctAnswer: 2,
    explanation:
      "Array is not a primitive type. The primitive types are: string, number, boolean, null, undefined, symbol, and bigint. Arrays are object types.",
    difficulty: "easy",
    category: "Basics",
  },
  {
    id: 3,
    question:
      "What will be the inferred type of the variable 'x' in: let x = 42;",
    options: ["any", "number", "integer", "Number"],
    correctAnswer: 1,
    explanation:
      "TypeScript infers the type from the assigned value. Since 42 is a number, TypeScript infers x as type 'number'.",
    difficulty: "easy",
    category: "Basics",
  },
  {
    id: 4,
    question: "How do you define an array of numbers in TypeScript?",
    options: [
      "let arr: number = [1, 2, 3];",
      "let arr: number[] = [1, 2, 3];",
      "let arr: [number] = [1, 2, 3];",
      "let arr: numbers = [1, 2, 3];",
    ],
    correctAnswer: 1,
    explanation:
      "Arrays are defined using Type[] syntax. number[] means an array of numbers. [number] would be a tuple with exactly one number.",
    difficulty: "easy",
    category: "Basics",
  },
  {
    id: 5,
    question: "What does the 'void' type represent?",
    options: [
      "A null value",
      "An undefined value",
      "No return value (for functions)",
      "An empty object",
    ],
    correctAnswer: 2,
    explanation:
      "The 'void' type is used for functions that don't return a value. It indicates the absence of a return value.",
    difficulty: "easy",
    category: "Basics",
  },
  {
    id: 6,
    question:
      "Which keyword is used to make a variable constant in TypeScript?",
    options: ["final", "const", "readonly", "constant"],
    correctAnswer: 1,
    explanation:
      "'const' declares a constant that cannot be reassigned. 'readonly' is used for object properties, not variables.",
    difficulty: "easy",
    category: "Basics",
  },
  {
    id: 7,
    question:
      "What is the correct syntax for an optional parameter in a function?",
    codeSnippet: `function greet(name: string, greeting???) {
  // ...
}`,
    options: [
      "greeting: string?",
      "greeting?: string",
      "greeting: ?string",
      "?greeting: string",
    ],
    correctAnswer: 1,
    explanation:
      "Optional parameters use the ? after the parameter name but before the type annotation: paramName?: Type",
    difficulty: "easy",
    category: "Functions",
  },
  {
    id: 8,
    question: "What is the output of this code?",
    codeSnippet: `let x: any = "hello";
x = 42;
console.log(typeof x);`,
    options: ["string", "number", "any", "Error"],
    correctAnswer: 1,
    explanation:
      "The 'any' type allows reassignment to any type. After x = 42, x holds a number, so typeof returns 'number'.",
    difficulty: "easy",
    category: "Basics",
  },
  {
    id: 9,
    question:
      "Which of these correctly defines a tuple with a string and a number?",
    options: [
      "let tuple: [string, number] = ['hello', 42];",
      "let tuple: (string, number) = ['hello', 42];",
      "let tuple: string | number = ['hello', 42];",
      "let tuple: {string, number} = ['hello', 42];",
    ],
    correctAnswer: 0,
    explanation:
      "Tuples are defined using [Type1, Type2, ...] syntax. Each position has a specific type.",
    difficulty: "easy",
    category: "Basics",
  },
  {
    id: 10,
    question:
      "What is the difference between 'null' and 'undefined' in TypeScript?",
    options: [
      "They are exactly the same",
      "'null' means no value assigned, 'undefined' means explicitly empty",
      "'undefined' means no value assigned, 'null' means explicitly empty",
      "Both represent errors",
    ],
    correctAnswer: 2,
    explanation:
      "'undefined' means a variable was declared but not assigned a value. 'null' is an intentional absence of a value.",
    difficulty: "easy",
    category: "Basics",
  },
  {
    id: 11,
    question: "How do you annotate a function's return type?",
    options: [
      "function add(a: number, b: number) -> number",
      "function add(a: number, b: number): number",
      "function add(a: number, b: number) => number",
      "function number add(a: number, b: number)",
    ],
    correctAnswer: 1,
    explanation:
      "Return types are annotated after the parameters with a colon: function name(params): ReturnType",
    difficulty: "easy",
    category: "Functions",
  },
  {
    id: 12,
    question: "What does this enum declaration create?",
    codeSnippet: `enum Color {
  Red,
  Green,
  Blue
}`,
    options: [
      "Red = 0, Green = 1, Blue = 2",
      "Red = 1, Green = 2, Blue = 3",
      "Red = 'Red', Green = 'Green', Blue = 'Blue'",
      "All values are undefined",
    ],
    correctAnswer: 0,
    explanation:
      "Numeric enums start at 0 by default and auto-increment. Red = 0, Green = 1, Blue = 2.",
    difficulty: "easy",
    category: "Basics",
  },
  {
    id: 13,
    question: "Which statement about interfaces is TRUE?",
    options: [
      "Interfaces can only have properties, not methods",
      "Interfaces can be used to describe object shapes",
      "Interfaces cannot be extended",
      "Interfaces exist at runtime",
    ],
    correctAnswer: 1,
    explanation:
      "Interfaces define the structure (shape) of objects, including properties and methods. They're erased at compile time.",
    difficulty: "easy",
    category: "Objects & Interfaces",
  },
  {
    id: 14,
    question: "What is the 'unknown' type used for?",
    options: [
      "The same as 'any' - allows all operations",
      "For variables that will never have a value",
      "For type-safe handling of values with unknown types",
      "For declaring constants",
    ],
    correctAnswer: 2,
    explanation:
      "'unknown' is a type-safe version of 'any'. You must narrow the type before performing operations on it.",
    difficulty: "easy",
    category: "Basics",
  },
  {
    id: 15,
    question: "What will this code output?",
    codeSnippet: `const arr: number[] = [1, 2, 3];
const doubled = arr.map(n => n * 2);
console.log(doubled);`,
    options: [
      "[1, 2, 3]",
      "[2, 4, 6]",
      "Error: map is not a function",
      "[1, 4, 9]",
    ],
    correctAnswer: 1,
    explanation:
      "The map method creates a new array with each element multiplied by 2: [1*2, 2*2, 3*2] = [2, 4, 6].",
    difficulty: "easy",
    category: "Basics",
  },
];
