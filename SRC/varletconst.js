//var keyword


//Declaration of same variable a
var a=10;
var a=20;
var a=30;

console.log(a);

//let b=10;
let b=20;//Redeclaratuon is not allowed with let keyword.powerfull feature




//Reassignment of same variable a

var y=10;
y=20;
y=30;

console.log(y);



//Hoisting:trying to access a variable before declaring the variable gives the eeror as undefined.
//var keyword allows to do hoisting without any error.
console.log(t);   //error:undefined
var t=100;

//console.log(x);  //ReferenceError: Cannot access 'x' before initialization
let x=100;




var i;
let j;
console.log(i);   //undefined
console.log(j);    //undefined


const PI=3.14;
//PI=900;             //Reassignment to const variable gives error as below line
console.log(PI);   //TypeError: Assignment to constant variable.

