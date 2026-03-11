// let person = {
//     name: "Myrza",
//     age: 16,
//     greet: function() {
//         console.log("Hello " + "my name is " + this.name);
        
//     }
// }

// console.log(person.greet());
// console.log(person.name);
// console.log(person.age);


// person.age += 1
// console.log(person.age);
// person.city = "Los Angeles"
// console.log(person.city);
// person.email


// let book = {
//     title: "JavaScript negizderi",
//     author: "John Doe",
//     year: 2024,
//     getSummary: function() {
//         return `${this.title} by ${this.author}, ${this.year} jyly basylgan.`
//     }
// }
// console.log(book.getSummary());



// let user = {
//     age: 20
// }

// user.age = 25
// console.log(user.age);


// let basket = {
//     apple: 5,
//     banana: 10,
//     getTotal: function() {
//         return this.banana + this.apple
//     }

// }

// console.log(basket.getTotal());


// let someObj = {

// }
// someObj.city = "Almaty"
// someObj.country = "Kazakhstan"
// console.log(someObj);


// let car = {
//     isStarted: false,
//     start: function() {
//         this.isSstarted = true
//     }
// }
// console.log(car.isStarted);
// car.start()
// console.log(car.isStarted);



// function sum(...numbers) {
//     let total = 0
//     for(let num of numbers) {
//         total += num
//     }
//     return total
// }

// console.log(sum(8, 4, 17));
// console.log(sum(8, 4));
// console.log(sum(8, 4, 17, 5));


// function greet(greeting, ...names) {
//     return `${greeting}, ${names.join(" jane ")}!`;
// }

// console.log(greet("Salem", "Ais", "Ardak", "Haka"));



// let numbers = [1, 2, 3]
// let moreNumbers = [...numbers, 4, 5, 6]
// console.log(moreNumbers);



// let person = {
//     name: "Ais",
//     age: 15
// }

// let contact = {
//     phone: 12345678,
//     email: "ais@mail.ru"
// }
// let fullProfile = {...person, ...contact}
// console.log(fullProfile);



// const fruits = ['apple', 'banana']
// const veggies = ['tomato', 'carrot']
// const food = [...fruits, ...veggies]
// console.log(food);


// const original = [10, 20, 30]
// const add = [...original, 40]
// console.log(add);


const middle = [3, 4]
const add = [1, 2, ...middle, 5, 6]
console.log(add);
