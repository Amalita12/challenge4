const prompt = require("prompt-sync")();
// let fruits = ["banana","apple","orange","kiwi"]
// fruits.push("coconut");
// fruits.pop();
// fruits.unshift("mango")
// fruits.shift()
// let numoffruits = fruits.length
// let index = fruits.indexOf("orange")
// console.log(index);
// for (let i = 0; i < fruits.length; i++){
//     console.group(fruits[i])
// }
// console.log(fruits[0])
// console.log(fruits[1])
// console.log(fruits[2])
// console.log(fruits[3])



// challenge 1

let arr = [];

for(let i = 0; i<5; i++) {
    let n = prompt('Entrez un entier : ');
    arr[i] = n;
}

console.log(arr.reverse().join(''));

// challenge 2
let tab = [];
let somme = 0;

for (let i = 0; i < 10; i++) {
    let n = prompt("Entrez un entier : ");
    tab.push(n);
    somme = somme +n;
}

let moyenne = somme / 10;

console.log("Somme : " + somme);
console.log("Moyenne : " + moyenne);


// challenge 5
let tab1 = [];
for (let i = 0; i < 7; i++) {
    tab1[i] = prompt("Entrez un entier : ");
}

let max = tab1[0];
let min = tab1[0];

for (let i = 1; i < 7; i++) {
    if (tab1[i] > max) max = tab1[i];
    if (tab1[i] < min) min = tab1[i];
}

console.log("Le plus grand : " + max);
console.log("Le plus petit : " + min);


