type Sizes = 'M' | 'L' | 'XL';
// type id = string | number;
// types can be defined by primitives

// type Product = {
//   id: string;
//   title: string;
//   createdAt: Date;
//   stock: number;
//   size: Sizes;
// }

// interfaces can be extended
// interfaces are usually used to represent an entity with multiple properties
interface Product {
  id: string;
  title: string;
  createdAt: Date;
  stock: number;
  size?: Sizes;
}

const products: Product[] = [];

products.push({
  id: '1',
  title: 'Product 1',
  createdAt: new Date(),
  stock: 10,
})

// It can still be used as a type
const addProducts = (product: Product) => {
  products.push(product)
}
