// Cách 1
// const person = {
//   name: "John Doe",
//   age: 25,
//   job: "Developer",
// };
// console.log(`Họ và tên: ${person.name}
// Tuổi: ${person.age}
// Công việc: ${person.job}`);
//*********************************** */
// Cách 2
// const person = new Object();
// person.name = "John Doe";
// person.age = 25;
// person.job = "Developer";
// console.log(`Họ và tên: ${person.name}
// Tuổi: ${person.age}
// Công việc: ${person.job}`);
//************************ */
//Cách 3
// function Person(name, age, job) {
//   this.name = name;
//   this.age = age;
//   this.job = job;
// }
// const person1 = new Person("John Doe", 25, "Developer");
// console.log(`Họ và tên: ${person1.name}
// Tuổi: ${person1.age}
// Công việc: ${person1.job}`);
//************************ */
// Cách 4
class Person {
  constructor(name, age, job) {
    this.name = name;
    this.age = age;
    this.job = job;
  }
}
const person1 = new Person("John Doe", 25, "Developer");
console.log(`Họ và tên: ${person1.name}
Tuổi: ${person1.age}
Công việc: ${person1.job}`);
