//✅Exercise 1
console.log(a);

var a = 5; // undefined because of hoisting


//✅ Exercise 2
console.log(a);

let a = 5; // ReferenceError: Cannot access 'a' before initialization

// ✅Exercise 3
var a = 5;

function test() {

console.log(a);

var a = 10;

}

test(); // undefined because every function has its own execution context and the variable a is hoisted to the top of the function scope, but it is not initialized until the line where it is assigned a value. Therefore, when console.log(a) is called, a is still undefined.

// ✅Exercise 4
var a = 100;

function x() {

console.log(a);

}

x(); // 100 because if the local memory of execution context does not have the variable, it will look for it in the outer memory. In this case, the outer memory has the variable a with a value of 100, so it will print 100.

// ✅Exercise 5
var a = 100;

function x() {

var a = 20;

console.log(a);

}

x();

console.log(a); // 20 and 100 because execution context of function x has its own local memory, so when console.log(a) is called inside the function, it will print the value of a in the local memory, which is 20. However, when console.log(a) is called outside the function, it will print the value of a in the global memory, which is 100.

// ✅Exercise 6
function x(){

console.log(a);

}

var a = 10;

x(); // 10 because inside the execution context of function x, it will look for the variable a in its local memory first. Since it does not find it there, it will look for it in the outer memory, which is the global memory in this case. The global memory has the variable a with a value of 10, so it will print 10.

// ✅Exercise 7
var a = 10;

function x(){

function y(){

console.log(a);

}

y();

}

x(); // 10 because inside the execution context of function y, it will look for the variable a in its local memory first. Since it does not find it there, it will look for it in the outer memory, which is the execution context of function x. The execution context of function x does not have the variable a either, so it will look for it in the global memory. The global memory has the variable a with a value of 10, so it will print 10.

// ✅Exercise 8
{
let a = 5;

}

console.log(a); // ReferenceError: a is not defined because the variable a is declared with let inside a block scope, so it is not accessible outside of that block. When console.log(a) is called outside of the block, it will throw a ReferenceError because a is not defined in that scope.

// ✅Exercise 9
const user = {

name:"John"

}

user.name="Alex"

console.log(user)
// Why does this work? // This works because the variable user is declared with const, which means that the reference to the object cannot be changed. However, the properties of the object can still be modified. In this case, we are changing the value of the name property of the user object, which is allowed.

// ✅Exercise 10
const user={}

user={

name:"abc"

}
// Why does this fail? // This fails because the variable user is declared with const, which means that the reference to the object cannot be changed. When we try to reassign the variable user to a new object, it will throw a TypeError because const variables cannot be reassigned.