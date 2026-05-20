//[] Brackets
let num = [1, 2, 3];
console.log(num);

// Constructor - new keyword
let colors = new Array("Blue", "Pink", "Purple", "Red");
console.log(colors);

//Array Methods
//inserting
colors.push("Black");//ending
console.log(colors);
colors.unshift("White");//starting
console.log(colors);
console.log(colors[2]);//access

//deleting
colors.pop();
console.log(colors);//last element will delete
colors.shift();
console.log(colors);

let color = new Array("Blue", "Pink", "Purple", "Red", "Green");
console.log(color);
console.log(color.splice(1, 1,"Black"));
console.log(color);

console.log(color.slice(1, 4));