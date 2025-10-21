import { faker } from "@faker-js/faker";

import { CreateProductDTO, FindProductsDTO, UpdateProductDTO } from "./products.dto";
import { Product } from "./products.model";

export const products: Product[] = [];

export const addProduct = (productData: CreateProductDTO): Product => {
  // product.id = 'asd' // a behavior like this is incorrect because is changing
  // a property that is not supposed to change.

  // this example is usually done in a DB
  const newProduct = {
    ...productData,
    id: faker.string.uuid(),
    createdAt: faker.date.recent(),
    updatedAt: faker.date.recent(),
    category: {
      id: productData.categoryId,
      name: faker.commerce.department(),
      createdAt: faker.date.recent(),
      updatedAt: faker.date.recent(),
    }
  }
  products.push(newProduct);
  return newProduct;
}

export const getProducts = () => {
  return products;
}

export const findProduct = (dto: FindProductsDTO): Product[] => {
  // This logic should be handled by the DB Engine or ORM
  return products;
}

// id should
export const updateProduct = (id: Product['id'], changes: UpdateProductDTO): Product => {
  const index = products.findIndex(product => product.id === id);
  if (index === -1) throw new Error('Product not found');

  const prevData = products[index];
  const updatedProduct = {
    ...prevData,
    ...changes,
    updatedAt: new Date(),
  }

  products[index] = updatedProduct;

  return updatedProduct;
}

// export const deleteProduct(id: string) => {

// }
