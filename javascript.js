// let num = 1;
// const x = 2;

// console.log(num,x);
// console.log(x);

// var y = 2;
// console.log(y);


// data type
// number

// let n = 2;
// const int = 3;

// console.log(n,int);


// string

// let lamita = "3";

// let kavita = 3;

// console.log(lamita,kavita);

//  let hello = typeof(lamita);
//  console.log(hello);


//  let x = 2;
//  let y = 2;

//  console.log(x===y);

// let x;
// console.log(x);

// let y = "";
// console.log(y)

// let z = null;
// console.log(z);


// operators

// assignmating operation
// let x = 2;

// x = x + 1;

// console.log(x);

// //airthmetic operator

//  let a = 1;

//  b = a + 5;
//  console.log(b);

// let num = 25;

// c = num % 2;
// console.log(c);

// //increment decrement

// let hell = 8;
// hell++;


// console.log(hell);

//argument operetor

// let x = 5;
//  x+=5;
//  console.log(x);

//  let y = 36;
//  y/=3;
//  console.log(y);
 

 //logical operator

 //or operator

//  let x = 4;
//  let y = "4";
//  let z = 5;

//  console.log(x==y || x==z);


 //and operator

 
//  let x = 4;
//  let y = "4";
//  let z = 4;

//  console.log(x===y && x===z);


//not operator

// let x = 5;

// console.log(x !== 5);

//convertor

// let strnumber="100";
// console.log(strnumber);

// let convertedNumber = Number(strnumber);
// console.log(convertedNumber);
// typeof(convertedNumber);
// let x = "hello";
// let y = 4;

// console.log(x,y);
// let a = typeof(x);
// let b = typeof(y);

//  console.log(a,b);

// // string to number

// let convertX = Number(x);
// console.log(typeof(convertX));
// let convertY = String(y);
// console.log(typeof(convertY));

// // Number to String

// let num = 90
// console.log(num, typeof num);
//    num = String(num)    
// console.log(num, typeof num);

// // string to Number
// let a = "hello"
//     a=  Number(a)  // Nan => Not a Number
// console.log(a, typeof a);

// // Number to Boolean
// let num3 = -89
// num3 = Boolean(num3)
// console.log(num3, typeof num3);

// // Boolean to Number 
// let student = false
// student = Number(student)
// console.log(student, typeof student);



//  let num4 = "20"
//  let num2 = 12;
//  console.log(num4 * num2);


 let hi =80                             
 console.log(hi, typeof hi);      //number to string
 hi=String(hi)
 console.log(hi, typeof hi);       

 
let jo= true 
console.log(jo , typeof jo);      //boolean to number
jo=Number(jo)
console.log(jo, typeof jo);


let ki=0
console.log(ki,typeof ki );     //number to boolean
ki=Boolean(ki)
console.log(ki,typeof ki );


let ji="hello"
console.log(ji,typeof ji);    //string to boolean
ji=Boolean(ji)
console.log(ji, typeof ji);


let lo="hiijddnn"
console.log(lo, typeof lo); //string to number
lo=Number(lo)
console.log( lo, typeof lo);


let pi=-65
console.log(pi,typeof pi);
pi=Boolean(pi)
console.log(pi,typeof pi);



// augmented operator

let kids = 80;

    //  kids =    kids + 3
    kids+=3
     console.log(kids);
     
    //  kids = kids % 2
    kids%=2
     console.log(kids);

  let number = 3
  number = number ** 3
  console.log(number);
  

  // increment/decrement operators

  let a = 12;
  a++
  console.log(a);
  a--;
  console.log(a);
  
  
     // Math objects in js

     console.log(Math.E);

     console.log(Math.round(3.19));
     console.log(Math.trunc(8.99090));
     console.log(Math.sign(0));
     console.log(Math.ceil(3.1));
     console.log(Math.floor(3.12));
     
     console.log(Math.min(a, kids, 89));
     console.log(Math.max(a, kids, 89));


     console.log(Math.floor(Math.random()* 6 + 1));
     
     
     
     

     // logical operators

     // and operator

     let light = "Yellow";

     if(light === "red") {
      console.log("Pls stop!");
     } else if(light === "Yellow") {
      console.log("wait")
     } else {
      console.log("You can go");
      
     }
     
          // or 

          let id = true
          let age = 22

          if(id == true && age>=18) {
            console.log("You can enter the college");
          } else {
            console.log("You can not enter");
          }

          // Not operator

          let login = true;

          if(!login) {
            console.log("Please Login");
             
          } else {
            console.log("Welcome");
            
          }