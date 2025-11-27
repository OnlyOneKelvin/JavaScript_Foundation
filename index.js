

// console.log("Hello, good morning.");
// *variables -> VAR LET CONST

// *old way of declaring varibales before (ES6)
// var y = "Tauzee";
// console.log(y);
// var y = "Femi";
// console.log(y);


// False
// console.log(g);
// g = 'undefines'
// var g = "ayo";

// * Introduced in ES6 (2015) to fix issues with var.

// let age =25;
// Major issues with var.

// if (true) {
//     var x = 10;
// }
// console.log (x)

// if (true) {
//     let x = 10; (= is called assignment operator)
// }
// console.log(x);


// console.log(b); (temporal dead zone: A temporal dead zone (TDZ) is a JavaScript concept where variables declared with let or const exist but cannot be accessed until their declaration is reached in the code's execution.)
// let b = 5;

// let b = 5; (this works)
// console.log(b);


// * let is used to declare variables that can be reassigned but cannot be redeclared in the same scope.

// let age = 25;
// age = 26;
// console.log(age);

// // Block Scope.

// if (true) {
//     let message = "Hello";
//     console.log(message); //works.
// }
// console.log(message) // ReferenceError.


// -> const - variables that stay constant
/* Definition:

Const is used to declare block-scoped variables that cannot be reassigned or redeclared.
*/

//const pi = 3.14159;
//console.log(pi);

//const president = "ABAT";
//presdient = "Ahmad";

// let tropical;

// tropical = "vanilla";
// console.log(tropical)
// tropical = "Tea";
// console.log(tropical)
// tropical = "Bread";
// console.log(tropical)

// ! you must assign a value when declaring a const variable.

// const y;

// const user = { name: "Ahmahd", age: 28 };
// ✅ you can modify properties
// console.log(user);


//📊 What Are Data Types?

// Data types define the kind of value a variable can hold - like numbers, texts, or objects.

// JAVASCRIPT DATA TYPES OVERVIEW
// Javascript has two major categories of data types:


// --> Primitive (String, Number, Boolean, undefined, null, BigInt, Symbol.)❌ Immutable

// --> Object (Object, Array, Function, Date) etc. ✅Mutable

// --> Primitive Data Types
// Primitive types are the most basic building blocks.
// They hold single values (not collections) and are immutable -- meaning you can't change them directly.

// ---> STRING
// Used for Text
// Let name = "Ibraheem";
// Let message = 'Hello';
// Let phrase = `My name is ${name}` --> Template literal

// Strings are immutable -- you can't change characters directly;

// Let str = "Hi";
// str

// ✅ Number

// Represents all numeric values (integers, decimals, etc.)

// Let age = 25;
// console.log(age);
// Let price = 99.99;
// console.log(price);

// JavaScript doesn't have separate types for integers and floats - just Number.


// ✅ Boolean

// Represents true or false values.

// Let isOnline = true;
// Let isAdmin = false;


//             ---> Object (Reference) Data Types
// --> Objects are collections of key-value pairs or complex structures. 
// --> They are mutable and stored by reference, not by value.


// -> OBJECT

// const user = {
//         name: "Ahmahd",
//         age: 25,
//         isPresident: true
//         }

// // console.log(user.name, user.age)
// console.log(user)


// ARRAY
// An ordered collection (list) of values
// const fruits = ["Apple", "Banana", "Orange", 90, true];
// console.log(fruits[2])
// console.log(fruits)



//         STRING PROPERTIES

// -->length
// -->Returns the number of characters in String.

// let text = "Hello world";
// console.log(text.length)
// const fruits = "Apple Banana Orange 90 true";
// console.log(fruits.length)

// --> String Methods
// -> Accessing Characters
// >Returns the character at a specific index.

// Let prLanguage = "JavaScript";
// console.log(prLanguage.charAt(0));
// console.log(prLanguage.charAt(4));


// ---> Extracting Part
// ->Slice (start, end)
// ->Extracts a section of a string (end not included).

// let sentence = "How are you doing?";
// console.log(sentence.slice(0, 5));
// console.log(sentence.slice(5));


// Searching & Finding
// indexOf(SearchingValue, startposition)
// Returns the first index of the specified value, or -1 if not found.

// let text = `Hello World, Welcome tp the World`;
// console.log(text.indexOf("W"));


//         -> Extracting Parts
// slice(start, end)
// Extracts a section of a string (end not included).

// const productImages = ["img1.jpg", "img2.jpg", "img3.jpg", "img4.jpg", "img5.jpg", "img6.jpg"];

// Show ONly first 3 images in main gallery, rest in thumbnail view. 

// const mainGalleryImages = productImages.slice(0, 3);
// console.log(mainGalleryImages);

// const thumbnailImages = productImages.slice(4);
// console.log(thumbnailImages);

// ---> API DEVELOPMENT - Request Processing

// -> Processing File Uploads
// -> Extracting file extension from uploaded file.
// const uploadedFile = 'quarterly-report.pdf';
// const fileExtension = uploadedFile.slice
// (uploadedFile.lastIndexOf('.'));
// console.log(fileExtension);

// ---> Email & Notification Systems
// ==> Email domain extraction
// const email = "astro@company.com"
// const domain = email.slice(email.indexOf('@') + 1);

// console.log(domain);
// const username = email.slice(0, email.indexOf('@'));
// console.log(username);


// ---> Substring(start, end)
// -> Similar to slice, but doesn't accept negative indexes.

// const creditCard = "4111111111111111"
// const maskedCard = creditCard.substring(0, 4) + "********" +  creditCard.substring(12);
// console.log(maskedCard);

// ---> URL Slug Generation
// const blogTitle = "How to Build Scalable Backend Systems in 2025";

// console.log(blogTitle.length);
// const slug = blogTitle.substring(0, 45).toLowerCase().replace(/ /g, "-");
// console.log(slug);


// -----> Array -> JAVASCRIPT
// --> What is an Array?
// -> An Array is a data structure that store multiple values in a single values variable. Arrays can hold any type of data: numbers, strings, objects, even other arrays.
// Array is denoted using [], and it is zero based.

// ----> Creating arrays

// const fruits = ['apple', 'banana', 'orange'];
// const numbers = [1, 2, 3, 4, 5];
// const mixed = [1, 'hello', true, null, {name: 'John'}];
// const empty = [];

// ---> Array Properties
// --> length
// --> Returns the number of elements in an Array. 

// const colors = ['red', 'green', 'blue'];
    // console.log(colors.length);


    // --> Array Methods
// -> Adding/Removing Elements 
// const animals = ['cat', 'dog'];
// animals.push('bird');

    // Add multiple elements 
// animals.push('fish', 'hamster');
// console.log(animals);
// File Upload Tracking
// Tracking uploaded files
// const uploadedFiles = [{filename: 'document.pdf', size: '2.5mb'},
//             {filename: 'image.jpg', size: '1.8mb'}];

// const newFile = {filename: 'video.mp4', size: '15.2mb'};

// uploadedFiles.push(newFile);
// console.log(uploadedFiles);

// pop() - Removes the last Element. 
// const fruits = ['apple', 'banana', 'orange'];
// const removed = fruits.pop();
// console.log(removed);
// console.log(fruits);

    // unshift - Adds elements to the beginning.
// const numbers = [2, 3, 4];
// numbers.unshift(1);
// console.log(numbers);
// numbers.unshift(-1, 0);
// console.log(numbers);

    // shift() - Removes the first Element. 
// const colors = ['red', 'green', 'blue'];
// const removed = colors.shift();
// console.log(colors);


        // Searching Elements 
// indexOf() - Finds the index of an element 
    // ! User Authentication Check
    // Checking if user is in blocked list 
// const blockedUsers = ['user123', 'spammer456', 'bot789'];
// const loginAttempt = 'user123';
// const isBlocked = blockedUsers.indexOf(loginAttempt);
// console.log(isBlocked);

// includes() - Checks if an element exists
// const pets = ['cat', 'dog', 'bird'];
// console.log(pets.includes('dog'));

//    .Find() - Returns the first element that matches a condition.
// const numbers = [5, 12, 8, 130, 44];
// const found = numbers.find(num => num > 10);
// console.log(found);


// const users = [
//     [101, "john@mail.com", 'active'],
//     [102, "john@mail.com", 'inactive'],
//     [103, "mike@email.com", 'active'],
//     [102, "taye@mail.com", 'inactive'],
    
// ];


// const foundUser = users.find(user => user[0] === 102);
// console.log(foundUser);

// .filter() - Finds all matches a new array of all matching elements

// const foundUser = users.filter(user => user[2] === 'active');
// console.log(foundUser);


        // Transforming Arrays
// Map() - Creates a new array by transforming each element 

// const numbers = [1, 2, 3, 4];
// const doubled = numbers.map(num => num * 2);
// console.log(doubled);

// const names = ['Thakzin', 'Ibnu', 'Thauzee', 'Ashiwaju'];
// const uppercase = names.map(name => name.toUpperCase());
// console.log(uppercase)

//  * slice() - Extracts a portion of an array (doesn't modify original)

//  ** server Load Distribution
// const servers = [
//     ['web01', 'primary', '80%'],
//     ['web02', 'primary', '75%'],
//     ['web03', 'secondary', '60%'],
//     ['web04', 'secondary', '55%'],
//     ['web05', 'backup', '10%']
// ]

// const secondaryServers = servers.slice(2, 4);
// console.log(secondaryServers);


    //     -> splice() - Adds/removes elements (modifies original)

    // The `splice()` method changes the contents of an array by;

    // -> removing, 
    // -> replacing, or 
    // -> adding elements at specific positions. 

    // It modifies the original array (unlink slice() which returns a new one).


    // 🛒 Removing an item from a shopping cart

// let cart = ['Shirt', 'Trousers', 'Shoes', 'Watch'];
// cart.splice(1, 2);
// console.log(cart);

// Adding a new item to the middle of a list 

// const playlist = ['Song A', 'Song B', 'Song D'];
// playlist.splice(2, 1, 'Song C');
// console.log(playlist);

// let fruits = ['orange', 'banana', 'berry', 'apple'];
// fruits.splice(1, 2);
// console.log(fruits);

// let gadgets = ['phones', 'watches', 'airpods', 'tabs'];
// gadgets.splice(1, 2, 'laptops');
// console.log(gadgets);

    // 📅Managing a To-Do List
// let tasks = ['Wake up', 'brush', 'exercise', 'breakfast'];
// tasks.splice(1, 1, 'shower');
// console.log(tasks);



            // JAVASCRIPT OBJECT

    // An object is data structure that stores information in keyvalues pairs.
    // Each key (also called a property) is like a label, and the value is the data stored under that label.


    // let person = {
    //     name: "Femi",
    //     age: 25, 
    //     course: "Computer Science",
    //     job: "Backend Engineer",
    //     tel: "08102673964",
    //     "first name": "John"
    // };
    // console.log(person);
    
    // Accessing object values 
    // There are two main ways access an object's value.
    //     Dot notation
    // console.log(person.name);

        // Bracket notation 
    // console.log(person["job"]);
    // console.log(person["first name"]);


        // Adding and Updating Properties
        // You can add new properties or update existing

    // person.country = "Nigeria"
    // person.age = 26;
    // console.log(person);

        // Deleting Properties. 
    // delete person.course;
    // console.log(person);

    // person.course = "Computer Science"
    // console.log(person);

        // Nested Objects

    // let person = {
    //     name: "Ahmed Ashiwaju",
    //     address: {
    //         city: "Abuja",
    //         zip: 419
    //     },
    //     hobbies: ["Campaign", "Corruption"]
    // }
    // console.log(person.address);
    // console.log(person.hobbies);
    // console.log(person.hobbies[0]);
    // console.log(person.hobbies.indexOf("Campaign"));


            // ->  LOOP
 // A Loop lets you repeat a block of code multiple times - automatically
            // `Types of Loops in JavaScript`
    // Loop Type (for, while, do ...while, for...of, for...in)


    // `for` -> When you know many times to repeat.
    // `while` -> When you don't know the exact count, but have a condition
    // `do...while` -> Similar to `while`, but runs at least once. 
    // `for...of` -> To loop through arrays or strings.
    // `for...in` -> To loop through object properties.

    // for(let i = 1; i <= 5; i++){
    //     console.log(i)
    // }

//     const dirtyDishes = ["plate", "bowl", "cup", "fork", "spoon"];

// for(let i = 0; i < dirtyDishes.length; i++){
//     console.log(washing: ${dirtyDishes[i]});
//     console.log(${dirtyDishes[i]} is now clean);
    
// }


        // Grocery Shopping (Working with Lists)
    // Checking items off your shopping list
// const shoppingList = ["milk", "eggs", "bread", "cheese" ];
// const cart = [];

// for (let i = 0; i < shoppingList.length; i++){
//     console.log(` ✅ Added ${shoppingList[i]} to cart`)
//     cart.push(shoppingList[i]);
// }
// console.log("Cart contains", cart);

        // While Loop
    // Runs as long as the condition is true.
    // let i = 0;
    // while(i < 5){
    //     console.log(i);
    // }  {THIS IS AN INFINITY SCHOOL}

    // let i = 0;
    // while(i < 5){
    //     console.log(i);
    //     i++;
    // }
        // Charging Your Phone
    // Monitoring battery level while charging. 

//     let batteryLevel = 15; // Starting with low battery
//     const chargingRate = 8; // % per iteration. 

//     console.log(" 📱 phone charging started...");
//     while(batteryLevel < 100){
//         batteryLevel += chargingRate;

//         if(batteryLevel > 100)  batteryLevel = 100;
//         console.log(`Battery: ${batteryLevel}%`);

//         if(batteryLevel >= 80){
//             console.log(" ⚡ Almost full! Fast charging slowing down...")
//         }
//     }
// console.log(batteryLevel);

// console.log(" 🔋 Battery fully charged");


//   ***    do...while Loop
//  Runs at least once, then, checks the condition.
//  the do...while loop is special because it guarantees the code runs at least once, then continues as long the condition remains true.
// let i = 0;
// do{
//     console.log(i);
//     i++;
// } while(i < 5);

// *** Password Length Checker
// let passwords = ["123", "pass", "mySecurePass123", "abc"]
// let index = 0;
// let validPassword = "";

// do{
//     let currentPassword = passwords[index];
//     console.log(`Checking Password: ${currentPassword}`);

//     if(currentPassword.length >= 8){
//         validPassword = currentPassword;
//         console.log(`Valid password found: ${validPassword}`);
//     } else{
//         console.log(`Too short! Minimum 8 characters required.`);
//     }
//     index++;
// } while(index < passwords.length && validPassword === "");


//  ***     ATM Withdrawal Validator.
// let balance = 1000;
// let withdrawalAmount = 1500;
// let attempts = 0;

// do{
//     attempts++;
//     console.log(`Attempt ${attempts}: Trying to withdraw $${withdrawalAmount}`);
//     if(withdrawalAmount <= balance){
//         // balance -= withdrawalAmount;
//         balance = balance - withdrawalAmount;
//         console.log(`Success! Withdrew $${withdrawalAmount}. New balance: $${balance}`);
//         break;
//     } else{
//         console.log(`Insufficient funds. Balance $${balance}`);
//         // withdrawalAmount -= 200; // Reduce withdrawal amount.
//         withdrawalAmount = withdrawalAmount - 200;
//     }
// } while (withdrawalAmount > 0);


//  ***    for...of Loop    (ES6)
//  Used to loop through arrays, strings, map, sets, etc.

// const fruits = ["apple", "banana", "orange"];
// for(const fruit of fruits){
//     console.log(fruit);
// }

//  *** Email Spam Filter.

// let emails = [
//     "hello@company.com",
//     "spam@lottery.com",
//     "friend@email.com",
//     "winner@fake.com",
//     "boss@work.com",
// ];

// let spamKeywords = ["spam", "lottery", "winner", "fake"];
// for (let email of emails){
//     let isSpam = false;
//     for(let keyword of spamKeywords){
//         if(email.includes(keyword)){
//             isSpam = true;
//             break;
//         }
//     }

//     if(isSpam){
//         console.log(`❌ SPAM: ${email}`);
//     } else{
//         console.log(`✔️ INBOX: ${email}`);
//     }
// }
//  ** Conditional statements
//  conditional statements check conditions (true/false expressions) and decide what code should run.

//  In Javascript, ther main conditional statements are:
/*
*if
*if...else
*else...if
*switch
*Temporary operator ?:
*operational chaining + nullish coalescing (modern js)
*/

// if statement 
// Runs a block only if the condition is true.

// let age = 20;
// if(age >= 18){
//     console.log("you are an adult")
// };


// if...else statement
// if  the condition is true -> run block A
// Else -> run block B

// let age = 15;
// if(age >= 18){
//     console.log("Adult");
// }else{
//     console.log("Minor");
// }


// else if Statement
// * Used when you need check multiple conditions.

// let score = 75;
// if(score >= 90){
//     console.log("A");
// } else if(score >= 70){
//     console.log("B");
// } else if(score >= 50){
//     console.log("C");
// } else{
//     console.log("Fail");
// }


//  **  Switch Statement
//  Used when you are checking one value against many cases.
//  Cleaner than many `else if` statements.


// let day = 3;
// switch(day){
//     case 1:
//         console.log("Monday");
//         break;
//     case 2:
//         console.log("Tuesday");
//         break;
//     case 3:
//         console.log("Wednesday");
//         break;
//     default:
//         console.log("Invalid day");
// }


//  *   Ternary Operator  `? :`.
//  Short form and      `if...else`
//  Good for simple decisions.

// let age = 18;

// let message = age >= 18 ? "Adult" : "Minor";

// console.log(message);



//  ***    Function in Javascript.
//  A function is reusable block of code that performs a specific task.
// You write function once, and use it many times.

// Why use function?


/*      
        *  -> Reduce code repetition
        *  -> Organize code into readable parts.
        *  -> Make code reusable
        *  -> Make programs cleaner.
*/

//  **  🧱  Basic Function Structure.

/*

        ****************
        function greet(){
        console.log("Hello!");
        }
        *****************
*/


//  *   `function`  ->  Keyword.
//  *   `greet`  ->  function name.
//  *   `()`  ->  parameters area.
//  *   `{}`  ->  function body.



//   To run the function:
    // **********
    // greet() //outputs: Hello!
//     // **********
// */

// * Function Parameters & Arguments
// Parameters -> placeholders inside the function
// Arguments -> actual values you pass


/*
    *********************
    function greet(name){
        console.log("Hello" + name);
    }

    greet("Ibraheem"); // argument: "Ibraheem"
    *********************
*/


// ⭐ Return statement 
// A function can return a value.

/*
    **************************
    function add(){
        return a + b;
    }
    console.log(add(5, 3)); // 8
    **************************
    Once return runs, the function stops execution.
    */


    // function returnName(){
    //     return 2 + 2;
    // }
    // console.log(returnName());

// ⭐ Default parameters   
/*
    ******************************
    function greet(name = "Guest"){
        console.log("Hello" + name);
    }
    greet(); // Hello Guest
    greet("sam"); / Hello Sam
    ******************************

*/

//  *** Types of Functions in JavaScript

//  *   Function Declaration

// function functionName(parameters){
//     return value;
// }

//  *   Function Expressions
// A function stored in a variable
// const functionName = function(){
//     console.log("Hi");
// }
// greet();



// const multiply = function(a, b){
//     return a * b;
// }

// console.log(multiply(5, 3)); // 15

//  *   Arrow functions(ES6+)

// const functionName = (parameters) =>  {
    // function body.
//     return value;
// };



//  Single  parameters (parenthesis optional)
// const square = X => X * X;


// No parameters


// const sayHello = () => "Hello";

// Implict return
// const add = (a, b) => a+b;


// --- CALLING THEN ---
// console.log(square(5));
// console.log(sayHello());

// console.log(add(10, 20));

//Using Math.pow()
// let result2 = Math.pow(5, 2);
// console.log(result2); // 25

// Immediately Invoked Function Expressions(IIFE)
// (It can also be called Anonymous Function.)

// (function(){

// })();


// or with arrow function
// (() => {
    // code here.
// })();


// **   Examples
// (function(){
//     const add = (a, b) => a + b;
//     const result = add(5, 7);
//     console.log("The sum is :", result);
// })();


// (() => {
//     const square = X => X * X;
//     const value = square(6);
//     console.log("The square is: ", value);
// })();


// Remove Duplicates from Array:

// Write a function that takes an array with duplicate elements and returns a new array containing only the unique elements.

// Example: [1, 2, 2, 3, 4, 4, 5] should return [1, 2, 3, 4, 5].


//  *** ✅  SOLUTION

// function removeDuplicates(arr){
//     return [...new Set(arr)];
// }
// console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5]))

// Write a function redundant that takes in a string str and returns a function that returns str.

// Examples
// const f1 = redundant("apple")
// f1() ➞ "apple"

// const f2 = redundant("pear")
// f2() ➞ "pear"

// const f3 = redundant("")
// f3() ➞ ""
// Notes
// Your function should return a function, not a string.


// function redundant(str){
//     return function(){
//         return str;
//     }
// }

// const f1 = redundant("apple");
// console.log(f1());

// function addition(num){
//     return num + 1;
// }

// console.log(0);


// console.log(9);

// console.log(-3);

            // Creating Object
    
// const Person = {
//     name: "John",
//     age: 30,

            //  *   Method
//     greet: function(){
//         return `Hello, my name is ${this.name}`;
//     }
// }
// console.log(person.name);
// console.log(person.greet());


//      ***  B4 ES6
// By convention, constructor functions are named starting with an uppercase letter. Its purpose is to initialize a new `Person` objects.

// function Person(name, age){

    // the `this` Keyword inside the constructor refers to that newly created object.
//     this.name = name;
//     this.age = age;

//     this.greet = function(){
//         return `Hello, my name is ${this.name}, and I'm ${this.age} years old`;
//     }
// }   

//  Creating instance
// const person1 = new Person('John', 30);
// const person2 = new Person('Jane', 25);

// console.log(per;]son2.greet());


//  ***   Array Properties

// function Library(name, books){
//     this.name = name;
//     this.name = books || [];


//     this.addBook = function(book){
//         this.books.push(book);
//     };
// }

// const lib = new Libery("City Libary", ["Math", "English"]);
// lib.addBook("Physics");

// console.log(lib.books);


//  *** Object-Oriented Programming (OOP) in JavaScript

/*
    OOP is a programming paradigm that organizes code around objects rather than functions and procedures.. JavaScript supports OOP through prototype-based inheritance (rather than class-based inheritance found in language like Java or c++), though ES6 introduced class syntax that provides a more familiar structure.
*/

// * ES6 classes 

//  Class Declaration
class Person{
    // The `constructor` Method
    //  The `constructor` is a special function that runs automatically when you create an object.
    constructor(name, age){
        this.name = name;
        this.age = age;
    }

    // method
    greet(){
        return `Hello, my name is ${this.name}`;
    }

    // Getter - to use what you created
    get birthYear(){
        return new Date().getFullYear() - this.age;
    }


     // Setter - to create
    set birthYear(year){
        this.age = new Date().getFullYear() - year;
    }
}



const person = new Person("Ceebii", 30);
console.log(person.greet());
person.birthYear = 2000;
console.log(person.birthYear);