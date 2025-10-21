import { BaseModel } from "../base.model";
import { Category } from "../categories/categories.model";

export type Sizes = 'M' | 'L' | 'XL';

export interface Product extends BaseModel {
  title: string;
  stock: number;
  size?: Sizes;
  // for nested properties is good to create its own interface
  category: Category
  image: string;
  description: string;
  price: number;
  color: string;
  isNew: boolean;
  tags: string[];
}


