import { User, ROLES } from "../new_types/01_enum";

const currentUser: User = {
  username: "tito",
  role: ROLES.USER
}

export const checkAdminRole = () => {
  if (currentUser.role === ROLES.ADMIN) {
    console.log("Access granted")
  } else {
    console.log("Access denied")
  }
}

export const checkRole = (role1: ROLES, role2: ROLES) => {
  if (currentUser.role === role1) {
    console.log("Access granted")
  } else if (currentUser.role === role2) {
    console.log("Access granted")
  } else {
    console.log("Access denied")
  }
}

export const checkRoleV2 = (roles: ROLES[]) => {
  if (roles.includes(currentUser.role)) {
    console.log("Access granted")
  } else {
    console.log("Access denied")
  }
}

// rest parameters
export const checkRoleV3 = (...roles: ROLES[]) => {
  if (roles.includes(currentUser.role)) {
    console.log("Access granted")
  } else {
    console.log("Access denied")
  }
}

checkAdminRole();
checkRole(ROLES.ADMIN, ROLES.SELLER);
checkRoleV2([ROLES.ADMIN, ROLES.SELLER]);
checkRoleV3(ROLES.SELLER, ROLES.USER);

