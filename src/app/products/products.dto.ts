import { Product } from "./products.model"

// utility types
// There are scenarios where some fields are not needed in the creation

export interface CreateProductDTO extends Omit<Product, 'id' | 'createdAt' | 'updatedAt' | 'category'> {
  categoryId: string;
}

// This is the opposite of Omit where we choose the types and create a new type
type example = Pick<Product, 'color' | 'description'>

// This is not the proper way of converting properties into optional
// interface UpdateProductDTO {
//     title?: string;
//     stock?: number;
//     description?: string;
//     price?: number;
// }

export interface UpdateProductDTO extends Partial<CreateProductDTO> { }

// This is opposite of Partial, we make all properties necessary
type example2 = Required<Product>

// We should not allow users to make modifications when reading a product
// Also, this is an example of nested utilities in TS
export interface FindProductsDTO extends Readonly<Partial<Omit<Product, 'tags'>>> {
  // The left hand readonly does not allow assigning a value
  // the right hand does not allow the mutation methods
  readonly tags?: ReadonlyArray<string>;
 }
