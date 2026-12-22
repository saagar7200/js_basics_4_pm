//! class

// let user = {
//   name: "",
//   email: "",
//   password: "",

// };

// let user1 = {
//   name: "",
//   email: "",
//   password: "",

// };

class Person {
  // name;
  // email;
  #password; //! private property

  //* initialize object properties
  constructor(name, email, password) {
    this.name = name;
    this.email = email;
    this.#password = password;
  }

  // getPassword() {
  //   return this.#password;
  // }

  // setPassword(password) {
  //   this.#password = password;
  // }

  get password() {
    return this.#password;
  }

  set password(password) {
    this.#password = password;
  }
}

//* creating object
const john = new Person("John Doe", "john@gmail.com", "1234578");

// john.#password = "sdfnsjd89ew";
// console.log(john.#password);
// console.log(john);
// const alice = new Person("Alice Doe", "alice@gmail.com", "98765432");
// console.log(alice);
// console.log(alice.getPassword());

//! inheritance
class Student extends Person {
  constructor(name, email, password, roll, faculty, year) {
    super(name, email, password);
    this.roll = roll;
    this.year = year;
    this.faculty = faculty;
  }
}

const student = new Student(
  "John Doe",
  "john@gmail.com",
  "12676543",
  56,
  "BCT",
  "2015",
);

console.log(student);

console.log(student.password);
student.password = "password12345";

//* this keyword -> object -> function

// let user1 = {
//   name: "Alice",
//   getName() {
//     console.log(this);
//     console.log(user1.name);
//   },
// };

// user1.getName();

// console.log(this);

// let user = {
//   name: "Ram",
//   getName: () => {
//     console.log(this);
//   },
// };

// let user = {
//   name: "Ram",
//   getName() {
//     console.log(this);
//     const child = () => {
//       console.log(this);
//     };
//     child();
//   },
// };

// user.getName();

// let user1 = {
//   name: "Alice",
//   getName() {
//     console.log(this.name); //
//   },
// };

// const fn = user1.getName;
// fn(); //

//* prototype

// Object ->

let user1 = {
  name: "Alice",
  getName() {
    console.log(this);
  },
};
console.log(user1.name);

console.log(user1.toString());

function Person1(name) {
  this.name = name;
}

Person1.prototype.greet = function () {
  console.log("Hello");
};
Person1.prototype.age = 12;

const person = new Person1("Ram");

// console.log(person.__proto__ === Person1);
person.greet();
console.log(person);
console.log(person.age);

// person -> Person1 -> per -> per -> Object -> null

console.log(Object.getPrototypeOf(user1));
console.log(Object.getPrototypeOf(person));

console.log(Object.getPrototypeOf(student));
