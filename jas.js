// Data-type conversion

// Implicit type conversion

  let joe = "20"
  let num2 = 12;
  console.log(joe * num2);
 

 //Explicit type conversion
 let a = "hello";
 console.log(typeof a, a);


// String to Number
let num = "Hello"
console.log(typeof num, num);

num = Number(num);
console.log(typeof num, num);


// Number to Strings

let number2 = 789;
console.log(typeof number2, number2);

number2 = String(number2);
console.log(typeof number2, number2);

// strings to boolean

let string = "hlvchgsxgflo";
console.log(typeof string, string);

string = Boolean(string);
console.log(typeof string, string);

// Boolean to Number

let boolean = false;
console.log(typeof boolean, boolean);

boolean = Number(boolean);
console.log(typeof boolean, boolean);

// Number to Boolean

let number3 = -86;
console.log(typeof number3, number3);

number3 = Boolean(number3);
console.log(typeof number3, number3);