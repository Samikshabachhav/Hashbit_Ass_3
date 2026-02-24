// Q1) Remove states starting with vowels using filter

console.log("Q1 Remove states starting with vowels:");

let states = [
    "Andhra Pradesh",
    "Bihar",
    "Odisha",
    "Uttar Pradesh",
    "Maharashtra",
    "Assam",
    "Punjab",
    "Karnataka"
];

let resultStates = states.filter(state => {
    let firstLetter = state[0].toLowerCase();
    return !['a','e','i','o','u'].includes(firstLetter);
});

console.log(resultStates);



// Q2 Reverse words in string

console.log("\nQ2 Reverse words:");

let str = "I love my India";

let reversed = str.split(" ").reverse().join(" ");

console.log(reversed);



// Q3 Convert INDIA to INDONESIA using splice

console.log("\nQ3 Using splice:");

let string = "INDIA";

let arr = string.split("");

arr.splice(3, 0, "O", "N", "E", "S");

let newString = arr.join("");

console.log(newString);



// Q4 Count vowels and consonants

console.log("\nQ4 Count vowels and consonants:");

let text = "JavaScript is very powerful language";

let vowels = 0;
let consonants = 0;

let vowelList = "aeiouAEIOU";

for(let char of text) {

    if(char.match(/[a-z]/i)) {

        if(vowelList.includes(char))
            vowels++;
        else
            consonants++;
    }
}

console.log("Vowels:", vowels);
console.log("Consonants:", consonants);



// Q5 Replace wrong word with correct word

console.log("\nQ5 Replace wrong word:");

function correctfn(string, wrong, correct) {

    return string.replace(wrong, correct);
}

console.log(correctfn("I love Jav", "Jav", "Java"));



// Q6 Filter numbers greater than 5

console.log("\nQ6 Numbers greater than 5:");

let inputArr = [1,2,3,9,10,7,5,4,3];

let answer = inputArr.filter(num => num > 5);

console.log(answer);



// Q7 Calculate average using map and reduce

console.log("\nQ7 Student averages:");

const students = [
{ name: "Ram", scores: [80, 70, 60] },
{ name: "Mohan", scores: [80, 70, 90] },
{ name: "Sai", scores: [60, 70, 80] },
{ name: "Hemang", scores: [90, 90, 80, 80] }
];

let averages = students.map(student => {

    let total = student.scores.reduce((sum, score) => sum + score, 0);

    let avg = total / student.scores.length;

    return {
        name: student.name,
        average: avg
    };
});

console.log(averages);



// Q8 Repeated sum until single digit

console.log("\nQ8 Repeated digit sum:");

function repeatedSum(num) {

    while(num > 9) {

        num = num.toString()
        .split("")
        .reduce((sum, digit) => sum + Number(digit), 0);
    }

    return num;
}

console.log(repeatedSum(456));



// Q9 Count words in paragraph

console.log("\nQ9 Count words:");

function countWords(paragraph) {

    return paragraph.trim().split(/\s+/).length;
}

console.log(countWords("JavaScript is easy and powerful language"));



// Q10 Reverse string

console.log("\nQ10 Reverse string:");

function reverseString(str) {

    return str.split("").reverse().join("");
}

console.log(reverseString("Hello"));



// Q11 Find average marks of students

console.log("\nQ11 Student average:");

let studentData = {
    student1: {
        subject1: 44,
        subject2: 56,
        subject3: 87,
        subject4: 97,
        subject5: 37
    },
    student2: {
        subject1: 44,
        subject2: 56,
        subject3: 87,
        subject4: 97,
        subject5: 37
    },
    student3: {
        subject1: 44,
        subject2: 56,
        subject3: 87,
        subject4: 97,
        subject5: 37
    }
};

let output = {};

for(let student in studentData) {

    let scores = Object.values(studentData[student]);

    let total = scores.reduce((sum, score) => sum + score, 0);

    let avg = total / scores.length;

    output[student] = {
        average: avg
    };
}

console.log(output);