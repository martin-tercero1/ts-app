const numbers:  number[] = [1, 2, 3, 4, 5];
numbers.push(6);
numbers.pop();

const numbers2: readonly number[] = [1, 2, 3, 4, 5];
// numbers2.push(6); // not possible
// numbers2.pop(); // this way can not mutate the original array
numbers2.filter(() => {});
numbers2.map(() => {});
// We still have access to array methods that do not allow mutations
