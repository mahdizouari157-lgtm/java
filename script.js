
// ==============================
// 1. STRING MANIPULATION FUNCTIONS
// ==============================

// Reverse a String
function reverseString(str) {
    return str.split("").reverse().join("");
}
console.log(reverseString("hello"));


// Count Characters
function countCharacters(str) {
    return str.length;
}
console.log(countCharacters("hello"));


// Capitalize Words
function capitalizeWords(sentence) {
    return sentence
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}
console.log(capitalizeWords("hello world"));


// ==============================
// 2. ARRAY FUNCTIONS
// ==============================

// Find Maximum
function findMax(arr) {
    return Math.max(...arr);
}
console.log(findMax([10, 20, 5, 40]));


// Find Minimum
function findMin(arr) {
    return Math.min(...arr);
}
console.log(findMin([10, 20, 5, 40]));


// Sum of Array
function sumArray(arr) {
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }

    return sum;
}
console.log(sumArray([1, 2, 3, 4]));


// Filter Array
function filterArray(arr) {
    return arr.filter(number => number > 10);
}
console.log(filterArray([5, 15, 20, 3, 30]));


// ==============================
// 3. MATHEMATICAL FUNCTIONS
// ==============================

// Factorial
function factorial(n) {
    let result = 1;

    for (let i = 1; i <= n; i++) {
        result *= i;
    }

    return result;
}
console.log(factorial(5));


// Prime Number Check
function isPrime(n) {
    if (n <= 1) {
        return false;
    }

    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
            return false;
        }
    }

    return true;
}
console.log(isPrime(7));
console.log(isPrime(10));


// Fibonacci Sequence
function fibonacci(n) {
    let sequence = [0, 1];

    for (let i = 2; i < n; i++) {
        sequence.push(sequence[i - 1] + sequence[i - 2]);
    }

    return sequence.slice(0, n);
}
console.log(fibonacci(10));
