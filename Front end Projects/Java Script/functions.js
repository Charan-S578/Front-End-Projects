//Add two Numbers

//no i/p and no o/p
function add() {
    let a = 50;
    let b = 10;
    let c = a+b;
    console.log(c);
}
add();

// i/p and no o/p
function add(a , b) {
    c = a+b;
    console.log(c) 
}
add(30, 40);

// no i/p but o/p
function add() {
    let a = 50;
    let b = 50;
    let c = a+b;
    return c;
}
console.log(add());

// i/p and o/p
function add(a , b) {
    let c = a+b;
    return c;
}
console.log(add(100, 50));

function greet(name, age) {
    return `Hello name is : ${name} Age is ${age}!`;
}
    console.log(greet("Charan",22));
    console.log(greet("Ram",21));


//Function Declaration , //Function allows hoisting
function square(num) {
    return num * num;
}
let c = square(10);
console.log(c);

//Function Expression  //This Function not allows hoisting ,cannot access sql before intialization.
let sql = function(num) {
    return num * num;
}
result = sql(5);
console.log(result);

//Arrow Function  //This Function not allows hoisting ,cannot access sq before intialization.
let sq = num => num * num 
console.log(sq(6));

//Multiple Parameters
let addd = (a, b) => a + b;
console.log(add(9, 5));
console.log(add(6, 6));

//Without Parameter
let greett = () => "Hello world";
console.log(greet());

