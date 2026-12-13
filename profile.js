// profile.js - ბეჭდავს მოკლე პროფილის ბარათს ცვლადების და template literal-ის გამოყენებით

const firstName = "Luka";
const city = "Tbilisi";
const isStudent = true;

let age = 19;
let completedLessons = 1;

completedLessons += 1;

console.log(`Name: ${firstName}, City: ${city}, Age: ${age}, Student: ${isStudent}, Lessons: ${completedLessons}`);
console.log(typeof firstName);
console.log(typeof age);
console.log(typeof isStudent);
