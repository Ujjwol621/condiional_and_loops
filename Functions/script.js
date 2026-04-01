// Q1 Write a function that uses a for loop to print numbers from 1 to 10.
// function print(){
//     for(let i=1; i<=10; i++){
//         console.log(i);
//     }
// }
// print()

// 2. Write a function that uses a `for` loop to calculate and return the sum of the first `n` natural numbers.
// const sum =(n) => {
//     let total = 0
//     for(let i=1; i<=n; i++){
//         total+=i
//     }
//     return total
// }
// console.log(sum(10)) // 55

// 3. Write a function that uses a `for` loop to print all even numbers between 1 and 20.
// const printEven = () => {
//     for(let i=1; i<=20; i++){
//         if(i%2===0){
//             console.log(i);
//         }
//     }
// }
// printEven()

// 4. Write a function that uses a `for` loop to print all odd numbers between 1 and 20.
// const printOdd = () => {
//     for(let i=1; i<=20; i++){
//         if(i%2!==0){
//             console.log(i);
//         }
//     }
// }
// printOdd()

// 5. Write a function that uses a `for` loop to calculate and return the factorial of a given number `n`.
// const factorial = (n) => {
//     for(let i=n-1; i>0; i--){
//         n*=i
//     }
//     return n
// }
// console.log(factorial(5)) // 120

//6. Write a function that uses a `for` loop to print the multiplication table of 5.
// const multiplicationTable = () => {
//     for(let i=1; i<=10; i++){
//         console.log(`5 x ${i} = ${5*i}`);
//     }
// }
// multiplicationTable()

// 7. Write a function that uses a `for` loop to print numbers from 10 to 1 in reverse order.
// const printReverse = () => {
//     for(let i=10; i>=1; i--){
//         console.log(i);
//     }
// }
// printReverse()

// 8. Write a function that uses a `for` loop to print all multiples of 3 between 1 and 30.
// const printMultiplesOf3 = () => {
//     for(let i=1; i<=30; i++){
//         if(i%3===0){
//             console.log(i);
//         }
//     }
// }
// printMultiplesOf3()

// 9. Write a function that uses a `for` loop to calculate and return the sum of all even numbers between 1 
// and 50.
// const sumEven = () => {
//     let total = 0
//     for(let i=1; i<=50; i++){
//         if(i%2===0){
//             total+=i
//         }
//     }
//     return total
// }
// console.log(sumEven()) // 650

// 10. Write a function that uses a `for` loop to calculate and return the sum of all odd numbers between 1 
// and 50.
// const sumOdd = () => {
//     let total = 0
//     for(let i=1; i<=50; i++){
//         if(i%2!==0){
//             total+=i
//         }    
//     }
//     return total
// }
// console.log(sumOdd()) // 625

// 11. Write a function that uses a `for` loop to print all numbers between 1 and 100 that are divisible by 5.
// const printMultiplesOf5 = () => {
//     for(let i=1; i<=100; i++){
//         if(i%5===0){
//             console.log(i);
//         }
//     }
// }
// printMultiplesOf5()


// 12. Write a function that uses a `for` loop to print the first 10 numbers in the Fibonacci sequence.
// let a = 1, b = 2
// const printFibonacci = () => {
//     console.log(a);
//     console.log(b);
//     for(let i=3; i<=10; i++){
//         let c = a + b
//         console.log(c);
//         a = b
//         b = c
//     }
// }
// printFibonacci()

// 13. Write a function that uses a `for` loop to count and return the number of digits in a given positive 
// integer.
// const countDigits = (n) => {
//     console.log(String(n).length);
// }
// console.log(countDigits(1234567)) // 7

// 14. Write a function that uses a `for` loop to print the square of each number from 1 to 10.
// const printSquares = () => {
//     for(let i=1; i<=10; i++){
//         console.log(i**2);
//     }
// }
// printSquares()


// 15. Write a function that uses a `for` loop to calculate and return the sum of the squares of the first `n` 
// natural numbers.
// const sumOfSquares = (n) => {
//     let total = 0
//     for(let i=1; i<=n; i++){
//         total += i**2
//     }
//     return total
// }
// console.log(sumOfSquares(10)) // 385

// 16. Write a function that uses a `for` loop to print the cube of each number from 1 to 10.
// const printCubes = () => {
//     for(let i=1; i<=10; i++){
//         console.log(i**3);
//     }
// }
// printCubes()

// 17. Write a function that uses a `for` loop to find and return the smallest number greater than 0 that is 
// divisible by both 3 and 4.
// const findSmallest = () => {
//     for(let i=1; ; i++){ // infinite loop until we find the number
//         if(i%3===0 && i%4===0){
//             return i
//         }
//     }
// }
// console.log(findSmallest()) // 12

// 18. Write a function that uses a `for` loop to print the first 10 even numbers.
// const printFirst10Even = () => {
//     for(let i=2; i<=20; i+=2){
//         console.log(i);
//     }
// }
// printFirst10Even()

// 19. Write a function that uses a `for` loop to print all numbers from 1 to 100 that are divisible by both 2 
// and 5.
// const printMultiplesOf2And5 = () => {
//     for(let i=1; i<=100; i++){
//         if(i%2===0 && i%5===0){
//             console.log(i);
//         }
//     }
// }
// printMultiplesOf2And5()

// 20. Write a function that uses a `for` loop to calculate and return the sum of all multiples of 3 or 5 below 
// 100.
// const sumMultiplesOf3Or5 = () => {
//     let total = 0
//     for(let i=1; i<100; i++){
//         if(i%3===0 || i%5===0){
//             total+=i
//         }
//     }
//     return total
// }
// console.log(sumMultiplesOf3Or5()) // 2318