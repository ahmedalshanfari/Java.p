// 1- Print first 10 even numbers
for (let i = 1; i <= 10; i++) {
    let even = i * 2;   // 2,4,6,...,20
    console.log(even);
}


// 2- Print first 15 Fibonacci numbers
let a = 0;
let b = 1;

for (let i = 0; i < 15; i++) {
    console.log(a);        
    let next = a + b;     
    a = b;
    b = next;
}


// 3- Print first 10 powers of 2  => 2,4,8,...,2^10
for (let i = 1; i <= 10; i++) {
    let value = Math.pow(2, i);
    console.log(value);
}


// 4- Find the largest number in an array of integers
function findLargest(arr) {
 
    let max = Math.max.apply(null, arr);
    return max;
}

// تجربة:
let numbers = [5, 12, 3, 9, 44, 7];
console.log(findLargest(numbers));  // 44


// 5- Print a square pattern of stars
function printSquare(size) {
    for (let i = 0; i < size; i++) {
        let row = "";
        for (let j = 0; j < size; j++) {
            row = row + "*";
        }
        console.log(row);
    }
}

// تجربة:
printSquare(5);


// 6- Check if a number is prime
function isPrime(n) {
    if (n <= 1) return false;     

    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
            return false;        
        }
    }
    return true;
}

// تجارب:
console.log(isPrime(7));   // true
console.log(isPrime(12));  // false


// 7- Sum of digits of an integer
function sumOfDigits(num) {
    let str = String(num);  
    let sum = 0;

    for (let i = 0; i < str.length; i++) {
        let digitChar = str.charAt(i);
        sum = sum + Number(digitChar); 
    }

    return sum;
}

// تجربة:
console.log(sumOfDigits(1234));   // 10


// 8- Reverse a string
function reverseString(str) {
    // نحول إلى array ثم نعكس ثم نرجع string
    return str.split("").reverse().join("");
}

// تجربة:
console.log(reverseString("Ahmed"));  // demhA


// 9- Count vowels in a string
function countVowels(str) {
    let vowelList = "aeiouAEIOU";
    let count = 0;

    for (let i = 0; i < str.length; i++) {
        if (vowelList.indexOf(str[i]) !== -1) {
            count = count + 1;
        }
    }

    return count;
}

// تجربة:
console.log(countVowels("The quick brown fox"));  // 5


// 10- Sum of all even numbers from 1 to 100
let sumEven = 0;

for (let i = 1; i <= 100; i++) {
    if (i % 2 === 0) {
        sumEven = sumEven + i;
    }
}

console.log(sumEven);


// 11- Find factorial of a number
function factorial(n) {
    let result = 1;

    for (let i = 1; i <= n; i++) {
        result = result * i;
    }

    return result;
}

// تجربة:
console.log(factorial(5));  // 120


// 12- Sort an array of integers in ascending order
function sortAscending(arr) {
    // sort مع مقارنة رقمية
    return arr.sort(function(a, b) {
        return a - b;
    });
}

// تجربة:
let nums = [33, 4, 1111, 222];
console.log(sortAscending(nums));  // [4, 33, 222, 1111]
