// Arrow function Problems//
// P1: Write an arrow function that doubles the given number
let double = (a,b)=> a + b
console.log(double(3,3));
// P2: Convert Celsius to Fahrenheit 
let tem = () =>{
    let f = Number(prompt(`enter your number here`))
    let c = (f - 32) * 5/9;
    console.log(`the temperature is ${c.toFixed(2)}`);
    
}
tem();
// Check if Number is Positive
let pos =()=>{
    let num = Number(prompt(`enter your number here`));
    if (num >0) {
        console.log(`this is positive ${num}`);
        
    } else {
        console.log(`this is negative`);
        
    }
}
pos();
///=====================================================================
//  Anonymous Function Problems:
// P1: Subtract Two Numbers
let neg = function(){
    let a = Number(prompt(`enter your number here`));
    let b = Number(prompt(`enter your number here`));
    console.log(`${a-b}`);
}
neg();
// P2: Display a Message
let dis = function(){
    console.log(`this is display`);
    
}
dis();
// P3: Calculate Area of a Circle
let Area = function(){
    const π = 3.14;
    let r = Number(prompt(`enter your number here`));
    console.log(`${π * (r*r.toFixed(2))}`);

}
Area();
// IIFE problem
// IIFE Problems:P1: Immediately Log a Number
(function(){
console.log(3);

}());
// Calculate and Show Square (IIFE) 
(function(){
    let d = Number(prompt(`enter your number here`));
    let e = Number(prompt(`enter your number here`));
console.log(d*e);

}());
// Closure problem
// P1: Create Counter Function
function one(counter) {
    return function Two(counters) {
        console.log(` ${counter} and ${counters}`);
        
    }
};
let closure = one(`pakistan`);
let ban = closure(`zindabad`);
// P2: Secure Password Setter
function PasswordManager(params) {
    let Password = "";
    return{
        set:function (newPass) {
            Password = newPass;
        },
        get:function () {
            return Password;
        }
    }
    
};
// 
let pass = PasswordManager();
pass.set("765432");
console.log(pass.get());
console.log(pass.password);
// multiply function
function value1() {
    let x = Number(prompt(`enter your number here`));
    return function value2() {
        let y = Number(prompt(`enter your number here`));
            console.log(`The product of ${x} and ${y} is ${x * y}`);

    }
};
let multiply = value1();
multiply();
// Recursive Problems:
function sum(n) {
    if (n ===0) return 1;
    return n + sum(n-1);
};
console.log(sum(3));
// P2: Power Function
function power() {
    let g = Number(prompt(`enter your number is here`));
    console.log(`your number is ${g} so its power is ${g * g}`);
}
power();
// P3: Reverse a String
const reverse =(str)=> str.split(``).reverse().join(``);
console.log(reverse("javascript"));



