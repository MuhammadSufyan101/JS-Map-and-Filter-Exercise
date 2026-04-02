let students = [
  { id: 1, name: "Ali", age: 18, marks: 85, isPresent: true },
  { id: 2, name: "Ahmad", age: 20, marks: 45, isPresent: false },
  { id: 3, name: "Zubair", age: 19, marks: 72, isPresent: true },
  { id: 4, name: "Sara", age: 21, marks: 95, isPresent: true },
  { id: 5, name: "Hina", age: 17, marks: 55, isPresent: false }
];


// Question 1!
let names = students.map(student => student.name);
console.log("Q1:", names);

console.log("----------------------");


// Question 2!
let marks = students.map(student => student.marks);
console.log("Q2:", marks);

console.log("----------------------");


// Question 3!
let results = students.map(student => {
  return {
    id: student.id,
    name: student.name,
    marks: student.marks,
    result: student.marks >= 50 ? "Pass" : "Fail"
  };
});
console.log("Q3:", results);

console.log("----------------------");


// Question 4!
let upperNames = students.map(student => student.name.toUpperCase());
console.log("Q4:", upperNames);

console.log("----------------------");

// Question 5!
let presentStudents = students.filter(student => student.isPresent === true);
console.log("Q5:", presentStudents);

console.log("----------------------");

// Question 6!
let passedStudents = students.filter(student => student.marks >= 50);
console.log("Q6:", passedStudents);

console.log("----------------------");

// Question 7!
let failedStudents = students.filter(student => student.marks < 50);
console.log("Q7:", failedStudents);

console.log("----------------------");

// Question 8!
let olderStudents = students.filter(student => student.age > 18);
console.log("Q8:", olderStudents);

console.log("----------------------");

// Question 9!
let passedNames = students
  .filter(student => student.marks >= 50)
  .map(student => student.name);
console.log("Q9:", passedNames);

console.log("----------------------");

// Question 10!
let absentUpperNames = students
  .filter(student => student.isPresent === false)
  .map(student => student.name.toUpperCase());
console.log("Q10:", absentUpperNames);

console.log("----------------------");

// Question 11!
let presentIDs = students
  .filter(student => student.isPresent === true)
  .map(student => student.id);
console.log("Q11:", presentIDs);

console.log("----------------------");


// Q12: Difference Between map() and filter()

// map() is used to transform each element of an array and returns a new array of the same length.
// filter() is used to select elements based on a condition and returns a new array that may have fewer elements.



// Q13: Why does map() always return an array?

// map() always returns an array because it applies a function to every element of the original array and stores the results in a new array.