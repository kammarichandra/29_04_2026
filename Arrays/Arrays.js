
let arr = [1, 2, 3]
console.log(arr)


let arr1 = ["apple", "banana", "mango", "grapes"]

console.log(arr1)
console.log(arr1[0])

//loop using array

let colours = ["red", "blue", "yellow", "green"]
for (let i = 0; i <= colours.length; i++) {
    console.log(colours[1])
}

//for each loop 

colours.forEach(color => {
    console.log(color)
})

//even nums 

let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9];

let evennums = nums.filter(n => n % 2 === 0);
console.log(evennums)

//squre num

let values = [10, 20, 30, 40];

let square = values.map(n => n * n);

console.log(values);

//largest num 
let arr2 = [20, 40, 10, 3, 22];
let largest = Math.max(...arr);

console.log(largest)  

//add elements 
let items = ["red", "blue"]

items.push("green");
items.unshift("yellow");
console.log(items);

// remove the elements
let elements1 = ["pen", "book","laptop"];

elements1.pop("laptop");
console.log(elements1)

//reverse the array
let elements2 = ["pen","book","laptop"];
elements2.reverse();
console.log(elements2);

