
//Question 1: Create an array of fruits and perform the following operations:
const fruits = ["Apple", "Banana", "Mango"];
// Add "Orange" using push()
fruits.push("Orange");

// Remove the last element using pop()
fruits.pop();
console.log(fruits);
fruits.push();
fruits.pop();



//Question 2: Array Methods
const numbers = [10, 20, 30, 40, 50];

// Use map() to create a new array with each number multiplied by 2
const doubledNumbers = numbers.map(num => num * 2);

// Use filter() to create a new array with numbers greater than 25
const filteredNumbers = numbers.filter(num => num > 25);
console.log(doubledNumbers);
console.log(filteredNumbers);


//Question 3: Object
const student = {
  name: "Rahim",
  age: 22
};
// Print all keys using Object.keys()
 const keys = Object.keys(student);
 console.log(keys);

 // Check the property "age"
 const hasAge = student.hasOwnProperty("age");
 console.log(hasAge);



 //Question 4: Spread Operator
  const arr1 = [1,2,3];
  const arr2 = [4,5,6];

  //marge the following arrays using the spead operator:
   const mergedArray = [...arr1, ...arr2];

   console.log(mergedArray);



  // Question 5: Rest Parameter
   //function:
   function sum(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}
 console.log(sum(10, 20, 30));


  Question 6: Hoisting
  // console.log(a);
   // var a = 10;

   //output: undefined








