let anyVar: any;
anyVar = 12;
anyVar= true;
anyVar = "martin";

let isNew: boolean = anyVar; // we should avoid this behavior
anyVar.doSomething(); // no error becausa anyVar could have a type with this method

let unknownVar: unknown;
unknownVar = 12;
unknownVar = true;
unknownVar = "martin";

let isOld: boolean = unknownVar;
unknownVar.touppercase(); // shows error

if (typeof unknownVar === "string") {
  unknownVar.toUpperCase(); // no error because TS knows that unknownVar is a string
}

// If for some reason we don't know the type of the return value
// is better to use unknown than any
const parse = (str: string): unknown => {
  return JSON.parse(str);
}

const result = parse("{\"name\": \"martin\"}");
console.log(result);

let unknownVar2: unknown;
unknownVar2 = 12;
unknownVar2 = true;
unknownVar2 = "martin";

if (typeof unknownVar2 === "string") {
  unknownVar2.toUpperCase();
}

if (typeof unknownVar2 === "boolean") {
  // now we can be sure that unknownVar2 is a boolean
  let isNewV2: boolean = unknownVar2;
}
