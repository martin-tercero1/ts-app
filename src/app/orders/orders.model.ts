import { BaseModel } from "../base.model";
import { Product } from "../products/products.model";
import { User } from "../users/user.model";

// This is an example of a more complex structure
interface Order extends BaseModel {
  products: Product[];
  user: User;
}
