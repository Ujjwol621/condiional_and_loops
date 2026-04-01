// 1. Write an arrow function that returns the sum of two numbers.
const sum = (a, b) => a + b
console.log(sum(3, 5)) // 8

// 2. Write an arrow function that returns the square of a number.
const square = (n) => n ** 2
console.log(square(4)) // 16

// 3. Write an arrow function that checks if a number is even or odd.
const isEven = (n) => n % 2 === 0
console.log(isEven(4)) // true
console.log(isEven(5)) // false

// 4. Write an arrow function that returns the length of a given string.
const getStringLength = (str) => str.length
console.log(getStringLength("Hello")) // 5

// 5. Write an arrow function that converts a string to uppercase.
const toUppercase = (str) => str.toUpperCase()
console.log(toUppercase("hello")) // "HELLO"

// 6. Write an arrow function that concatenates two strings.
const concatenateStrings = (str1, str2) => str1 + str2
console.log(concatenateStrings("Hello, ", "world!")) // "Hello, world!"

// 7. Write an arrow function that returns the larger of two numbers.
const getLarger = (a, b) => a > b ? a : b
console.log(getLarger(3, 5)) // 5

// 8. Write an arrow function that checks if a number is positive, negative, or zero.
const checkNumber = (n) => {
    if (n > 0) {
        return "Positive"
    } else if (n < 0) {
        return "Negative"
    } else {
        return "Zero"
    }
}
console.log(checkNumber(3)) // "Positive"
console.log(checkNumber(-2)) // "Negative"
console.log(checkNumber(0)) // "Zero"

// 9. Write an arrow function that takes an array of numbers and returns the first element.
const getFirstElement = (arr) => arr[0]
console.log(getFirstElement([1, 2, 3, 4])) // 1

// 10. Write an arrow function that returns the last character of a given string.
const getLastCharacter = (str) => str[str.length - 1]
console.log(getLastCharacter("Hello")) // "o"

// 11. Write an arrow function that takes an array and returns the sum of its elements.
const sumArray = (arr) => {
    let total = 0
    for (let i = 0; i < arr.length; i++) {
        total += arr[i]
    }
    return total
}
console.log(sumArray([1, 2, 3, 4])) // 10

// 12. Write an arrow function that returns all even numbers from an array.
const getEvenNumbers = (arr) => {
    let evenNumbers = []
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            evenNumbers.push(arr[i])
        }
    }
    return evenNumbers
}
console.log(getEvenNumbers([1, 2, 3, 4, 5, 6])) // [2, 4, 6]

// 13. Write an arrow function that returns all strings longer than 5 characters from an array.
// const getLongStrings = (arr) => {
//     for(let i=0; i<arr.length; i++){
//         if(arr[i].length>5){
//             console.log(arr[i]);
//         }
//     }
// }
// getLongStrings(["Hello", "world", "JavaScript", "is", "awesome"]) // "JavaScript", "awesome"

// or using filter method

const getLongStrings = (arr) => arr.filter(str => str.length > 5)
console.log(getLongStrings(["Hello", "world", "JavaScript", "is", "awesome"])) // ["JavaScript", "awesome"]

// 14. Write an arrow function that doubles each number in an array.
const doubleNumbers = (arr) => arr.map(n => n * 2) // using map method to create a new array with doubled values
console.log(doubleNumbers([1, 2, 3, 4])) // [2, 4, 6, 8]

// 15. Write an arrow function that checks if a given element exists in an array.
const elementExists = (arr, element) => arr.includes(element) // using includes method to check if element exists in the array
console.log(elementExists([1, 2, 3, 4], 3)) // true
console.log(elementExists([1, 2, 3, 4], 5)) // false

// 16. Write an arrow function that filters out numbers greater than 10 from an array.
const filterGreaterThan10 = (arr) => arr.filter(n => n <= 10)
console.log(filterGreaterThan10([5, 10, 15, 20])) // [5, 10]

//other methods to solve the same problem
// const filterGreaterThan10 = (arr) => {
//     let filteredArray = []
//     for(let i=0; i<arr.length; i++){
//         if(arr[i] <= 10){
//             filteredArray.push(arr[i])   
//         }
//     }
//     return filteredArray
// }
// console.log(filterGreaterThan10([5, 10, 15, 20])) // [5, 10]