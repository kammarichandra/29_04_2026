//recursive function 

let sum = 0;
let one = function rec(a) {
    if (a == 0) {
        return 0;
    }
    sum += a;
    return sum + rec(a - 1);
}
console.log(one(10));

//print 1 to N 
function printnums(n) {
    if (n == 0) return;
    printnums(n - 1);
    console.log(n);
}
printnums(5)

// n to 1

function revnums(n) {
    if (n === 0) return;

    revnums(n - 1);
    console.log(n - 1);
};
revnums(4)


//factorial

function factorial(n) {
    if (n == 0) return 1;
    return n * factorial(n - 1)
}
console.log(5)

//power of nums

function powernum(base, exp) {
    if (exp == 0) return 1;
    return base * powernum(base, exp - 1)
}
console.log(powernum(2, 3))

//reverse string 

function revstr(str) {
    if (str === "") return "";
    return revstr(str.slice(1)) + str[0];
}
console.log(revstr("chnadra"))

//palindrome

function palindrome(str) {
    if (str.length <= 1) return true;
    if (str[0] == str[str.length - 1]) return false;

    return palindrome(str.slice(1, -1));
}
console.log(palindrome("madam"))


//this keyword 

let person = {
    name: "chandra",
    greet: function () {
        console.log(this)
    }
};
person.greet();

//change propety 

let car = {
    brand: "BMW",
    showbrand() {
        console.log(this)
    }
}
car.showbrand()

// Nested object 

let user = {
    name: "chandra",
    age: 22,
    dept: "it",
    show() {
        console.log(this,
            this,
            this)
    }
}
user.show()

// using this key word in arrow function

let obj = {
    name: "js",
    show1: () => {
        console.log(this.name)
    }
}
obj.show1();

let obj1 = {
    name: " chandra",
    hello() {
        console.log(this)
    },
    hello1: () => {
        console.log(this)
    }
}
obj1.hello();
obj1.hello1();