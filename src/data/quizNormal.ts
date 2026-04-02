import { QuizQuestion } from "../types";

export const normalQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "What is the result of this type?",
    codeSnippet: `type A = { name: string };
type B = { age: number };
type C = A & B;`,
    options: [
      "C can be either A or B",
      "C must have both name and age properties",
      "C is an empty type",
      "This causes a compile error",
    ],
    correctAnswer: 1,
    explanation:
      "The & operator creates an intersection type. C must have all properties from both A and B: { name: string; age: number }.",
    difficulty: "normal",
    category: "Objects & Interfaces",
  },
  {
    id: 2,
    question: "What does this code demonstrate?",
    codeSnippet: `function process(value: string | number) {
  if (typeof value === 'string') {
    return value.toUpperCase();
  }
  return value.toFixed(2);
}`,
    options: [
      "Function overloading",
      "Type narrowing/Type guard",
      "Generic function",
      "Type casting",
    ],
    correctAnswer: 1,
    explanation:
      "This is type narrowing using typeof as a type guard. Inside each branch, TypeScript knows the specific type.",
    difficulty: "normal",
    category: "Advanced Types",
  },
  {
    id: 3,
    question: "What is the inferred type of 'result'?",
    codeSnippet: `const data = {
  name: 'Alice',
  age: 30
} as const;

type Result = typeof data;`,
    options: [
      "{ name: string; age: number }",
      "{ readonly name: 'Alice'; readonly age: 30 }",
      "{ name: 'Alice'; age: 30 }",
      "const { name: string; age: number }",
    ],
    correctAnswer: 1,
    explanation:
      "'as const' creates a readonly type with literal values. Properties become readonly and types become literal types.",
    difficulty: "normal",
    category: "Advanced Types",
  },
  {
    id: 4,
    question:
      "Which access modifier makes a property accessible only within the class and its subclasses?",
    options: ["public", "private", "protected", "internal"],
    correctAnswer: 2,
    explanation:
      "'protected' allows access within the class and its subclasses. 'private' only allows access within the declaring class.",
    difficulty: "normal",
    category: "Classes",
  },
  {
    id: 5,
    question: "What does this generic function do?",
    codeSnippet: `function identity<T>(arg: T): T {
  return arg;
}`,
    options: [
      "Always returns undefined",
      "Returns the same type as the input",
      "Converts any type to string",
      "Creates a new instance of T",
    ],
    correctAnswer: 1,
    explanation:
      "This is the identity function. It returns the same value and preserves its type. The generic T ensures type safety.",
    difficulty: "normal",
    category: "Generics",
  },
  {
    id: 6,
    question: "What will TypeScript infer as the type of 'items'?",
    codeSnippet: `const items = [1, 'two', 3, 'four'];`,
    options: [
      "any[]",
      "(string | number)[]",
      "[number, string, number, string]",
      "unknown[]",
    ],
    correctAnswer: 1,
    explanation:
      "TypeScript infers a union type array when elements have different types. Here it's (string | number)[].",
    difficulty: "normal",
    category: "Basics",
  },
  {
    id: 7,
    question: "What is the purpose of the 'keyof' operator?",
    codeSnippet: `interface Person {
  name: string;
  age: number;
}
type PersonKeys = keyof Person;`,
    options: [
      "Creates an array of keys",
      "Creates a union type of property names",
      "Returns the number of keys",
      "Validates key existence",
    ],
    correctAnswer: 1,
    explanation:
      "'keyof' creates a union type of all property names. PersonKeys is 'name' | 'age'.",
    difficulty: "normal",
    category: "Advanced Types",
  },
  {
    id: 8,
    question: "What does this code output?",
    codeSnippet: `class Counter {
  private count = 0;
  
  increment = () => {
    this.count++;
  };
  
  getCount() {
    return this.count;
  }
}

const counter = new Counter();
const inc = counter.increment;
inc();
console.log(counter.getCount());`,
    options: ["0", "1", "undefined", "Error: Cannot read property 'count'"],
    correctAnswer: 1,
    explanation:
      "Arrow functions preserve 'this' context. Even when extracted, inc() still refers to the counter instance.",
    difficulty: "normal",
    category: "Classes",
  },
  {
    id: 9,
    question: "What type does Partial<T> create?",
    codeSnippet: `interface User {
  name: string;
  age: number;
}
type PartialUser = Partial<User>;`,
    options: [
      "Same as User",
      "All properties become optional",
      "All properties become required",
      "Only primitive properties remain",
    ],
    correctAnswer: 1,
    explanation:
      "Partial<T> makes all properties optional. PartialUser is { name?: string; age?: number }.",
    difficulty: "normal",
    category: "Advanced Types",
  },
  {
    id: 10,
    question: "What is declaration merging?",
    codeSnippet: `interface Box {
  width: number;
}

interface Box {
  height: number;
}`,
    options: [
      "An error - interfaces cannot have the same name",
      "The second interface overwrites the first",
      "Both declarations merge into one interface",
      "Creates a union of both interfaces",
    ],
    correctAnswer: 2,
    explanation:
      "Interfaces with the same name automatically merge. Box has both width and height properties.",
    difficulty: "normal",
    category: "Objects & Interfaces",
  },
  {
    id: 11,
    question: "What does 'Pick<T, K>' do?",
    codeSnippet: `interface User {
  id: number;
  name: string;
  email: string;
  age: number;
}
type UserPreview = Pick<User, 'id' | 'name'>;`,
    options: [
      "Removes id and name from User",
      "Creates a type with only id and name",
      "Makes id and name optional",
      "Creates a union type",
    ],
    correctAnswer: 1,
    explanation:
      "Pick<T, K> creates a type by selecting the specified properties. UserPreview has only id and name.",
    difficulty: "normal",
    category: "Advanced Types",
  },
  {
    id: 12,
    question: "What is the correct way to extend a class in TypeScript?",
    codeSnippet: `class Animal {
  constructor(public name: string) {}
}

// How to create Dog class?`,
    options: [
      "class Dog implements Animal { }",
      "class Dog extends Animal { }",
      "class Dog : Animal { }",
      "class Dog inherits Animal { }",
    ],
    correctAnswer: 1,
    explanation:
      "'extends' is used for class inheritance. 'implements' is used for implementing interfaces.",
    difficulty: "normal",
    category: "Classes",
  },
  {
    id: 13,
    question: "What does this discriminated union enable?",
    codeSnippet: `type Shape = 
  | { kind: 'circle'; radius: number }
  | { kind: 'square'; size: number };

function area(shape: Shape) {
  switch (shape.kind) {
    case 'circle':
      return Math.PI * shape.radius ** 2;
    case 'square':
      return shape.size ** 2;
  }
}`,
    options: [
      "Runtime type checking",
      "Exhaustive type narrowing based on 'kind'",
      "Converting between shape types",
      "Dynamic property access",
    ],
    correctAnswer: 1,
    explanation:
      "Discriminated unions use a common literal property ('kind') to narrow types. TypeScript knows exact type in each case.",
    difficulty: "normal",
    category: "Advanced Types",
  },
  {
    id: 14,
    question: "What does the 'readonly' modifier do in this context?",
    codeSnippet: `interface Config {
  readonly apiKey: string;
  endpoint: string;
}

const config: Config = {
  apiKey: 'abc123',
  endpoint: '/api'
};`,
    options: [
      "Makes apiKey immutable at runtime",
      "Prevents apiKey reassignment at compile time",
      "Makes apiKey optional",
      "Encrypts apiKey value",
    ],
    correctAnswer: 1,
    explanation:
      "'readonly' is a compile-time check preventing reassignment. It doesn't affect runtime behavior.",
    difficulty: "normal",
    category: "Objects & Interfaces",
  },
  {
    id: 15,
    question: "What is the type of 'getValue' return?",
    codeSnippet: `function getValue<T>(obj: T, key: keyof T): T[keyof T] {
  return obj[key];
}

const user = { name: 'Alice', age: 30 };
const result = getValue(user, 'name');`,
    options: ["string", "number", "string | number", "'Alice'"],
    correctAnswer: 2,
    explanation:
      "T[keyof T] is a union of all property value types. For user, it's string | number (name's type or age's type).",
    difficulty: "normal",
    category: "Generics",
  },
  {
    id: 16,
    question: "What does the 'never' type represent?",
    options: [
      "A value that is always undefined",
      "A value that is always null",
      "A value that never occurs (unreachable code)",
      "A value that can be anything",
    ],
    correctAnswer: 2,
    explanation:
      "'never' represents values that never occur - like functions that always throw or infinite loops.",
    difficulty: "normal",
    category: "Basics",
  },
  {
    id: 17,
    question: "What is the result of this mapped type?",
    codeSnippet: `type Readonly<T> = {
  readonly [K in keyof T]: T[K];
};`,
    options: [
      "Removes all properties",
      "Makes all properties writable",
      "Makes all properties readonly",
      "Makes all properties optional",
    ],
    correctAnswer: 2,
    explanation:
      "This mapped type iterates over all keys in T and makes each property readonly.",
    difficulty: "normal",
    category: "Advanced Types",
  },
  {
    id: 18,
    question: "What does 'Omit<T, K>' do?",
    codeSnippet: `interface User {
  id: number;
  name: string;
  password: string;
}
type PublicUser = Omit<User, 'password'>;`,
    options: [
      "Keeps only the password property",
      "Removes the password property",
      "Makes password optional",
      "Encrypts the password property",
    ],
    correctAnswer: 1,
    explanation:
      "Omit<T, K> creates a type by removing specified properties. PublicUser has id and name, but not password.",
    difficulty: "normal",
    category: "Advanced Types",
  },
  {
    id: 19,
    question: "What is the purpose of the constructor shorthand?",
    codeSnippet: `class Point {
  constructor(
    public x: number,
    public y: number
  ) {}
}`,
    options: [
      "Only declares parameters",
      "Automatically creates and initializes properties",
      "Makes parameters optional",
      "Creates getter and setter methods",
    ],
    correctAnswer: 1,
    explanation:
      "Adding public/private/protected to constructor parameters automatically creates and initializes class properties.",
    difficulty: "normal",
    category: "Classes",
  },
  {
    id: 20,
    question: "What will this assertion do?",
    codeSnippet: `const input = document.getElementById('myInput') as HTMLInputElement;
input.value = 'Hello';`,
    options: [
      "Validates at runtime that element is HTMLInputElement",
      "Tells TypeScript to treat it as HTMLInputElement",
      "Converts the element to HTMLInputElement",
      "Creates a new HTMLInputElement",
    ],
    correctAnswer: 1,
    explanation:
      "Type assertions tell TypeScript to treat a value as a specific type. No runtime conversion or validation occurs.",
    difficulty: "normal",
    category: "Basics",
  },
];
