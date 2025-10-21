import { faker } from '@faker-js/faker';

import { addProduct, products, updateProduct, findProduct } from "./products/products.service";

for (let index = 0; index < 5; index++) {
  addProduct({
    title: faker.commerce.productName(),
    stock: faker.number.int({min: 10, max: 100}),
    categoryId: faker.string.uuid(),
    image: faker.image.url(),
    description: faker.commerce.productDescription(),
    price: parseInt(faker.commerce.price()),
    color: faker.color.rgb(),
    isNew: faker.datatype.boolean(),
    tags: faker.helpers.arrayElements(['new', 'hot', 'sale']),
    size: faker.helpers.arrayElement(['M', 'L', 'XL'])
  });
}

console.log(products);

const product = products[0];
updateProduct(product.id, { title: 'new title' });
console.log(products[0]);

// Just for the purpose of example
findProduct({
  stock: 10,
  size: 'XL'
})
