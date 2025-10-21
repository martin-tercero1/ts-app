// Overloading means providing multiple signatures
// for the same function

// unknown should go as the last signature

// sometimes overloading is not needed
// when the only thing changing are the parameters and not the return type

// Martin => ["M", "a", "r", "t", "i", "n"]
// ["M", "a", "r", "t", "i", "n"] => Martin

function parseStr(input: string): string[]
function parseStr(input: string[]): string
function parseStr(input: number): boolean

function parseStr(input: unknown): unknown {
  if (Array.isArray(input)) {
    return input.join("");
  } else if (typeof input === "string") {
    return input.split("");
  } else if (typeof input === "number") {
    return true;
  }
}

const arrRes = parseStr("Martin");
arrRes.reverse();
console.log(arrRes);

const strRes = parseStr(["M", "a", "r", "t", "i", "n"])
strRes.toLowerCase();
console.log(strRes);

const boolRes = parseStr(123);
console.log(boolRes);
