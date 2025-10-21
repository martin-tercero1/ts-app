export enum ROLES {
  ADMIN = "admin",
  SELLER = "seller",
  USER = "user"
}

export type User = {
  username: string;
  role: ROLES; // it can only be within the ROLES options
}

const martinUser: User = {
  username: "tito",
  role: ROLES.ADMIN
  // role: "admin", // incorrect
}

console.log(martinUser)
// Enums are usually used for fixed sets of values
