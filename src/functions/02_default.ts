// Default parameters
const createProduct = (
  id: string | number,
  isNew: boolean = false,
  stock: number = 0
) => {
  return {
    id,
    isNew,
    stock
  }
}

console.log(createProduct("1"));
console.log(createProduct("1", true));
console.log(createProduct("1", true, 12));
