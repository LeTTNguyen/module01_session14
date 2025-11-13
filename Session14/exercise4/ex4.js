const original = {
  name: "Bob",
  age: 30,
};
// Copy Object
// Cách 1
// const copy_original = { ...original };
// console.log(copy_original);
// Cách 2
// const new_original = {};
// Object.assign(new_original, original);
// console.log(new_original);
// Cách 3
const copy_original = JSON.parse(JSON.stringify(original));
console.log(copy_original);
copy_original["name"] = "Charlie";
console.log(copy_original);
