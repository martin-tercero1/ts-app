// TS knows that this function never ends
const withOuthEnd = () => {
  while(true) {
    console.log("Never stop learning...");
  }
}

const fail = (message: string) => {
  throw new Error(message);
}

const example = (input: unknown) => {
  if (typeof input === "string") {
    return "this is a string";
  } else if (Array.isArray(input)) {
    return "this is an array";
  }

  return fail("Invalid input");
}

console.log(example("string"));
console.log(example([1, 2, 3]));
console.log(example(12)); // execution stops on errors
console.log(example("string after failed")); // program never gets here
