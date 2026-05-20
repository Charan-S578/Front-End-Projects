//Arithmetic Operator
let a = 10;
let b = 5;
console.log("Arithmetic Operators");
console.log(a+b);//15
console.log(a-b);//5
console.log(a*b);//50
console.log(a/b);//2
console.log(a%b);//0
console.log(a**b);//100000
console.log(a+b);
console.log(a+b);
let x = 9;
console.log(x++);
console.log(x);
let y = 10;
console.log(y--);
console.log(y);

//Assignment Operators
let d = 5;
console.log("Assignment Operators")
console.log(d=5);//5
console.log(d+=3);//8
console.log(d-=3);//5
console.log(d*=5);//25
console.log(d/=5);//5
console.log(d%=5);//0

//Relational Operators
let m = 5;
let n = "5";
let o = "3";
console.log("Relational Operators");
console.log(m==n);//true
console.log(m===n);//false
console.log(m!=o);//true
console.log(m!==o);//true
console.log(m>o);//true;
console.log(m>=o);//true
console.log(m<o);//false
console.log(m<=o);//false

//Logical Operators
let age = 17;
console.log("Logical Operators");
console.log(age < 18);//true
console.log(age > 18);//false
console.log(age > 18 && age < 30);
console.log(age < 18  || age > 30);

//Ternary Operators
console.log("Logical Operators");
let canVote = (age <= 18) ? "Yes" : "No";
console.log(canVote);//yes
let num = 17;
let res = (num%2==0) ? "Even" : "Odd";
console.log(res);

//Type Operators
console.log("Type Operators");
let p = "10";
console.log(typeof p);
let s = "Hello"
console.log(s);
console.log(typeof s);
let f = true;
console.log(f);
console.log(typeof f);
console.log([1,2,3] instanceof Array);





