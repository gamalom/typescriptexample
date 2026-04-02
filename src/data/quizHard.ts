import { QuizQuestion } from "../types";

export const hardQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "What is the resulting type?",
    codeSnippet: `type DeepReadonly<T> = {
  readonly [P in keyof T]: T[P] extends object
    ? DeepReadonly<T[P]>
    : T[P];
};

interface User {
  name: string;
  address: {
    city: string;
  };
}

type ReadonlyUser = DeepReadonly<User>;`,
    options: [
      "All properties are readonly at top level only",
      "All properties including nested ones are readonly",
      "Only object properties are readonly",
      "This causes a type error",
    ],
    correctAnswer: 1,
    explanation:
      "DeepReadonly recursively applies readonly to all properties. When a property extends object, it recursively applies DeepReadonly, making all nested properties readonly too.",
    difficulty: "hard",
    category: "Advanced Types",
  },
  {
    id: 2,
    question: "What type does 'Result' resolve to?",
    codeSnippet: `type UnionToIntersection<U> = 
  (U extends any ? (k: U) => void : never) extends 
  ((k: infer I) => void) ? I : never;

type Result = UnionToIntersection<{ a: 1 } | { b: 2 }>;`,
    options: [
      "{ a: 1 } | { b: 2 }",
      "{ a: 1 } & { b: 2 }",
      "{ a: 1; b: 2 }",
      "never",
    ],
    correctAnswer: 1,
    explanation:
      "UnionToIntersection converts a union type to an intersection type using contravariant position inference. The result is { a: 1 } & { b: 2 }.",
    difficulty: "hard",
    category: "Advanced Types",
  },
  {
    id: 3,
    question: "What does the 'infer' keyword do in conditional types?",
    codeSnippet: `type ReturnType<T> = T extends (...args: any[]) => infer R ? R : never;`,
    options: [
      "Declares a new generic type parameter",
      "Infers and captures a type within the conditional type",
      "Checks if a type is inferrable",
      "Creates a type assertion",
    ],
    correctAnswer: 1,
    explanation:
      "'infer' is used in conditional types to declare a type variable that TypeScript will infer. Here, R captures the return type of the function.",
    difficulty: "hard",
    category: "Advanced Types",
  },
  {
    id: 4,
    question: "What is the output type?",
    codeSnippet: `type TupleToUnion<T extends any[]> = T[number];

type Result = TupleToUnion<[string, number, boolean]>;`,
    options: [
      "[string, number, boolean]",
      "string | number | boolean",
      "string & number & boolean",
      "Array<string | number | boolean>",
    ],
    correctAnswer: 1,
    explanation:
      "T[number] indexes the tuple type with 'number', which returns a union of all element types. This converts [A, B, C] to A | B | C.",
    difficulty: "hard",
    category: "Advanced Types",
  },
  {
    id: 5,
    question: "What does this mapped type produce?",
    codeSnippet: `type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<string & K>}\`]: () => T[K];
};

type Person = { name: string; age: number };
type PersonGetters = Getters<Person>;`,
    options: [
      "{ name: () => string; age: () => number }",
      "{ getName: () => string; getAge: () => number }",
      "{ get_name: () => string; get_age: () => number }",
      "This causes a type error",
    ],
    correctAnswer: 1,
    explanation:
      "Key remapping with 'as' transforms property names. Template literal types with Capitalize transform 'name' to 'getName' and 'age' to 'getAge'.",
    difficulty: "hard",
    category: "Advanced Types",
  },
  {
    id: 6,
    question: "What is the issue with this code?",
    codeSnippet: `class Container<T> {
  private value: T;
  
  constructor(value: T) {
    this.value = value;
  }
  
  static create<T>(): Container<T> {
    return new Container<T>(undefined);
  }
}`,
    options: [
      "No issue",
      "Cannot use generics with static methods",
      "undefined is not assignable to type T",
      "Static methods cannot return class instances",
    ],
    correctAnswer: 2,
    explanation:
      "The static method tries to pass undefined to the constructor expecting type T. Unless T explicitly includes undefined, this is a type error.",
    difficulty: "hard",
    category: "Generics",
  },
  {
    id: 7,
    question: "What type does this conditional type resolve to?",
    codeSnippet: `type IsArray<T> = T extends any[] ? true : false;

type A = IsArray<string[]>;
type B = IsArray<string>;
type C = IsArray<[1, 2, 3]>;`,
    options: [
      "A: true, B: false, C: false",
      "A: true, B: false, C: true",
      "A: true, B: true, C: true",
      "A: false, B: false, C: true",
    ],
    correctAnswer: 1,
    explanation:
      "string[] extends any[] (true), string doesn't extend any[] (false), [1,2,3] (tuple) extends any[] (true since tuples are arrays).",
    difficulty: "hard",
    category: "Advanced Types",
  },
  {
    id: 8,
    question: "What is the purpose of 'declare' keyword?",
    codeSnippet: `declare const API_KEY: string;
declare function fetchData(url: string): Promise<any>;`,
    options: [
      "Creates a constant at runtime",
      "Declares types without generating JavaScript code (ambient declarations)",
      "Marks variables as immutable",
      "Exports the declaration",
    ],
    correctAnswer: 1,
    explanation:
      "'declare' creates ambient declarations that tell TypeScript about types without generating any JavaScript. Used for describing external code or global variables.",
    difficulty: "hard",
    category: "Modules & Namespaces",
  },
  {
    id: 9,
    question: "What does this type compute?",
    codeSnippet: `type StringToUnion<S extends string> = 
  S extends \`\${infer C}\${infer Rest}\`
    ? C | StringToUnion<Rest>
    : never;

type Result = StringToUnion<'abc'>;`,
    options: ["'abc'", "'a' | 'b' | 'c'", "['a', 'b', 'c']", "never"],
    correctAnswer: 1,
    explanation:
      "This recursively splits a string into individual characters using template literal type inference. 'abc' becomes 'a' | 'b' | 'c'.",
    difficulty: "hard",
    category: "Advanced Types",
  },
  {
    id: 10,
    question: "What is the variance of this generic type parameter?",
    codeSnippet: `type Consumer<T> = (value: T) => void;`,
    options: ["Covariant", "Contravariant", "Invariant", "Bivariant"],
    correctAnswer: 1,
    explanation:
      "Function parameters are contravariant. Consumer<Animal> can accept Consumer<Cat> because a function that consumes any Animal can safely be used where Cat is expected.",
    difficulty: "hard",
    category: "Advanced Types",
  },
  {
    id: 11,
    question: "What is the result of this type?",
    codeSnippet: `type NonNullable<T> = T extends null | undefined ? never : T;

type Result = NonNullable<string | null | undefined>;`,
    options: [
      "string | null | undefined",
      "string",
      "never",
      "null | undefined",
    ],
    correctAnswer: 1,
    explanation:
      "NonNullable distributes over the union. string doesn't extend null|undefined (returns string), null extends null|undefined (never), undefined extends null|undefined (never). Result: string.",
    difficulty: "hard",
    category: "Advanced Types",
  },
  {
    id: 12,
    question: "What is wrong with this code?",
    codeSnippet: `interface Cloneable<T> {
  clone(): T;
}

class User implements Cloneable<User> {
  constructor(public name: string) {}
  
  clone() {
    return { name: this.name };
  }
}`,
    options: [
      "Nothing is wrong",
      "clone() returns an object literal, not a User instance",
      "Cloneable cannot be generic",
      "User needs to extend a class",
    ],
    correctAnswer: 1,
    explanation:
      "The clone method returns a plain object {name: string}, not an instance of User. TypeScript's structural typing accepts it, but it may cause runtime issues.",
    difficulty: "hard",
    category: "Classes",
  },
  {
    id: 13,
    question: "What does 'satisfies' keyword do?",
    codeSnippet: `type Colors = Record<string, [number, number, number]>;

const palette = {
  red: [255, 0, 0],
  green: '#00ff00',
} satisfies Colors;`,
    options: [
      "Validates the type without widening",
      "Creates a type assertion",
      "This causes a compile error",
      "Converts the value to the specified type",
    ],
    correctAnswer: 2,
    explanation:
      "This causes an error because 'green' is a string, not a tuple. 'satisfies' validates that the value matches the type while preserving the inferred type.",
    difficulty: "hard",
    category: "Advanced Types",
  },
  {
    id: 14,
    question: "What type does this produce?",
    codeSnippet: `type Flatten<T> = T extends Array<infer U> ? Flatten<U> : T;

type Result = Flatten<number[][][]>;`,
    options: ["number[][]", "number[]", "number", "Array<number>"],
    correctAnswer: 2,
    explanation:
      "Flatten recursively unwraps array types. number[][][] → number[][] → number[] → number. The recursion stops when T is no longer an array.",
    difficulty: "hard",
    category: "Advanced Types",
  },
  {
    id: 15,
    question: "What is the type of 'keys'?",
    codeSnippet: `const obj = {
  a: 1,
  b: 'hello',
  c: true
} as const;

type Keys = keyof typeof obj;`,
    options: [
      "string",
      "'a' | 'b' | 'c'",
      "string | number | symbol",
      "keyof any",
    ],
    correctAnswer: 1,
    explanation:
      "'typeof obj' gets the type of the object, and 'keyof' extracts the keys as a union of literal types: 'a' | 'b' | 'c'.",
    difficulty: "hard",
    category: "Advanced Types",
  },
  {
    id: 16,
    question: "What does this decorator factory do?",
    codeSnippet: `function Log(prefix: string) {
  return function (
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
  ) {
    const original = descriptor.value;
    descriptor.value = function (...args: any[]) {
      console.log(\`\${prefix}: calling \${propertyKey}\`);
      return original.apply(this, args);
    };
  };
}`,
    options: [
      "Logs before method execution",
      "Replaces the method entirely",
      "Logs after method execution",
      "Prevents method from being called",
    ],
    correctAnswer: 0,
    explanation:
      "This method decorator logs a message before calling the original method. It wraps the original function, logs, then calls the original with apply().",
    difficulty: "hard",
    category: "Classes",
  },
  {
    id: 17,
    question: "What is the purpose of module augmentation?",
    codeSnippet: `// original-module.d.ts
declare module 'original-module' {
  interface Config {
    newProperty: string;
  }
}`,
    options: [
      "To replace an existing module",
      "To add declarations to an existing module without modifying it",
      "To create a new module",
      "To remove declarations from a module",
    ],
    correctAnswer: 1,
    explanation:
      "Module augmentation allows you to add new declarations to existing modules. The interface merging adds 'newProperty' to the existing Config interface.",
    difficulty: "hard",
    category: "Modules & Namespaces",
  },
  {
    id: 18,
    question: "What type inference occurs here?",
    codeSnippet: `function createPair<T, U>(first: T, second: U): [T, U] {
  return [first, second];
}

const pair = createPair('hello', 42);`,
    options: [
      "[any, any]",
      "[string, number]",
      "[unknown, unknown]",
      "Array<string | number>",
    ],
    correctAnswer: 1,
    explanation:
      "TypeScript infers the generic parameters from the arguments. T is inferred as string from 'hello', U as number from 42. Return type is [string, number].",
    difficulty: "hard",
    category: "Generics",
  },
  {
    id: 19,
    question: "What does this recursive type compute?",
    codeSnippet: `type Reverse<T extends any[]> = 
  T extends [infer First, ...infer Rest]
    ? [...Reverse<Rest>, First]
    : [];

type Result = Reverse<[1, 2, 3]>;`,
    options: ["[1, 2, 3]", "[3, 2, 1]", "never", "[]"],
    correctAnswer: 1,
    explanation:
      "This recursively reverses a tuple. [1,2,3] → [...Reverse<[2,3]>, 1] → [...[3,2], 1] → [3, 2, 1].",
    difficulty: "hard",
    category: "Advanced Types",
  },
  {
    id: 20,
    question: "What is the difference between these two?",
    codeSnippet: `type A = { [K in 'a' | 'b']: K };
type B = { [K in 'a' | 'b' as K]: K };`,
    options: [
      "They are exactly the same",
      "A creates {a: 'a', b: 'b'}, B causes an error",
      "A causes an error, B creates {a: 'a', b: 'b'}",
      "A creates {a: 'a' | 'b', b: 'a' | 'b'}",
    ],
    correctAnswer: 0,
    explanation:
      "Both produce {a: 'a', b: 'b'}. The 'as K' in B is redundant key remapping that doesn't change anything. Both map each key to itself.",
    difficulty: "hard",
    category: "Advanced Types",
  },
  {
    id: 21,
    question: "What does this type guard pattern accomplish?",
    codeSnippet: `function isError(value: unknown): value is Error {
  return value instanceof Error;
}

function process(value: unknown) {
  if (isError(value)) {
    console.log(value.message);
  }
}`,
    options: [
      "Runtime type checking only",
      "Compile-time type checking only",
      "Both runtime check and TypeScript type narrowing",
      "Creates a new Error instance",
    ],
    correctAnswer: 2,
    explanation:
      "Type predicates (value is Error) combine runtime checking (instanceof) with TypeScript type narrowing. Inside the if block, TypeScript knows value is Error.",
    difficulty: "hard",
    category: "Advanced Types",
  },
  {
    id: 22,
    question: "What is the result type?",
    codeSnippet: `type RequireAtLeastOne<T, Keys extends keyof T = keyof T> =
  Pick<T, Exclude<keyof T, Keys>> &
  {
    [K in Keys]-?: Required<Pick<T, K>> & Partial<Pick<T, Exclude<Keys, K>>>
  }[Keys];

interface Options {
  a?: string;
  b?: number;
  c?: boolean;
}

type Result = RequireAtLeastOne<Options, 'a' | 'b'>;`,
    options: [
      "Options with all properties required",
      "Options where at least one of 'a' or 'b' must be present",
      "Options with only 'a' and 'b'",
      "This causes a type error",
    ],
    correctAnswer: 1,
    explanation:
      "RequireAtLeastOne creates a type where at least one of the specified keys must be present. It uses mapped types and unions to enforce this constraint.",
    difficulty: "hard",
    category: "Advanced Types",
  },
  {
    id: 23,
    question: "What does the -? modifier do in mapped types?",
    codeSnippet: `type Required<T> = {
  [P in keyof T]-?: T[P];
};`,
    options: [
      "Makes properties optional",
      "Removes the optional modifier from properties",
      "Makes properties nullable",
      "Removes readonly modifier",
    ],
    correctAnswer: 1,
    explanation:
      "The -? modifier removes the optional (?) modifier from properties. Similarly, +? adds it, -readonly removes readonly, and +readonly adds it.",
    difficulty: "hard",
    category: "Advanced Types",
  },
  {
    id: 24,
    question: "What is the output type?",
    codeSnippet: `type Head<T extends any[]> = T extends [infer H, ...any[]] ? H : never;
type Tail<T extends any[]> = T extends [any, ...infer R] ? R : never;

type First = Head<[1, 2, 3]>;
type Rest = Tail<[1, 2, 3]>;`,
    options: [
      "First: 1, Rest: [2, 3]",
      "First: [1], Rest: [2, 3]",
      "First: 1, Rest: 2 | 3",
      "First: number, Rest: number[]",
    ],
    correctAnswer: 0,
    explanation:
      "Head extracts the first element type (1). Tail extracts remaining elements as a tuple type [2, 3]. Uses variadic tuple type inference.",
    difficulty: "hard",
    category: "Advanced Types",
  },
  {
    id: 25,
    question: "What does this code pattern represent?",
    codeSnippet: `const Brand = Symbol();
type Brand<T, B> = T & { [Brand]: B };

type USD = Brand<number, 'USD'>;
type EUR = Brand<number, 'EUR'>;

function processUSD(amount: USD) {}

const dollars = 100 as USD;
const euros = 50 as EUR;

processUSD(dollars); // OK
processUSD(euros); // Error`,
    options: [
      "Type aliasing",
      "Branded types / Nominal typing pattern",
      "Generic constraints",
      "Intersection types",
    ],
    correctAnswer: 1,
    explanation:
      "This is the branded/nominal types pattern. It makes structurally identical types (both numbers) incompatible by adding a phantom brand property using a unique symbol.",
    difficulty: "hard",
    category: "Real-World Patterns",
  },
];
