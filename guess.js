!

const c=1
const b=100
const answer=Math.trunc(Math.random()*b+c)
console.log(answer);


let attempt=0;
let guess;
let running =false;
while(!running){
guess= window.prompt('guess the number between ${c}-${d}' );
guess=number(guess)
attempt++;


if(NaN(guess)){
  console.log("enter a number");
}else if(guess< c || guess>b){
  console.log("enter a valid number b/w 1 to 100 ");
} else{
  console.log(guess)
}



}