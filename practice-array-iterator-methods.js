//Task1: Adding and removing elements
let fruits = ["apple", "banana", "cherry"];
fruits.push("orange");  //adding at end
fruits.shift();     //removing first element
fruits.unshift("grape");    //adding at beginning
console.log(fruits);

//Task 2: Query and Acess
let colors = ["red", "blue", "green", "blue", "yellow"];
let includesResult = colors.includes("blue");     //checking for blue
let firstIndex = colors.indexOf("blue");    //first index of blue
let lastIndex = colors.lastIndexOf("blue");    //last index of blue
console.log([includesResult, firstIndex, lastIndex]);

//Tsk 3: Combining arrays
let teamA = ["Alice", "Bob"];
let teamB = ["Charlie", "Diana"];
let allTeams = teamA.concat(teamB);     //combining two arrays
allTeams.push("Eve");       //adding element at last
console.log(allTeams);

//Task 4: Extracting and slicing
let numbers = [10, 20, 30, 40, 50];
let middleNumbers = numbers.slice(1, 3); //extracting elements
numbers.splice(3, 2, 60, 70);   //removing and adding elements
console.log("middleNumbers:", middleNumbers);
console.log("numbers;", numbers);

//Task 5:Sorting and reversing
let scores = [85, 70, 95, 60, 75];
let ascendingScores = scores.sort((a, b) => a - b);
ascendingScores.reverse();
console.log(scores);
