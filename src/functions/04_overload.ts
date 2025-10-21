// Martin => ["M", "a", "r", "t", "i", "n"]
// ["M", "a", "r", "t", "i", "n"] => Martin

function parseStr(input: string | string[]): string | string[] {
  if (Array.isArray(input)) {
    return input.join("");
  } else {
    return input.split("");
  }
}

const arrRes = parseStr("Martin");
// arrRes.reverse(); // TS can not infer the exact type
if (Array.isArray(arrRes)) {
  arrRes.reverse();
}
console.log(arrRes);

const strRes = parseStr(["M", "a", "r", "t", "i", "n"])
// strRes.toLowerCase(); // TS can not infer the exact type
if (typeof strRes === 'string') {
  strRes.toLowerCase();
}
console.log(strRes);
