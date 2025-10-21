// Optional parameters must be at the end


const createProduct = (
  id: string | number,
  isNew?: boolean,
  stock?: number
  // If we do not provide a value for stock, it will be undefined
) => {
  // fallback
  return {
    id,
    isNew: isNew || true,
    stock: stock || 0
  }

  // nullish coalescing operator only checks for null and undefined
  // return {
  //   id,
  //   isNew: isNew ?? true,
  //   stock: stock ?? 0
  // }
}

// || is a fallback operator but it can lead to mistakes
// 0 === false
// '' === false
// false === false
console.log(createProduct("1", true, 12));
console.log(createProduct("1"));
console.log(createProduct(1, false, 0));
