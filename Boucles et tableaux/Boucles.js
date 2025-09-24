const prompt = require("prompt-sync")();

// challenge 1
let n = prompt("Entrez un nombre : ");
for (let i = 1; i <= 10; i++) {
    console.log(i,"x",n,"=",i*n)
}

// challenge 2
let test = 0;
let x =prompt('Entrez un nombre : ')
for(let i=1; i<=x; i++){
if (x%i == 0){
        test =test+1;
    }
}
    if ( test == 2){
        console.log(x, "est un nombre premier");
        }
        else{
            console.log(x, "n'est pas premier")
        }
//challenge 3
let somme = 0;
let max = null;
while (true) {
  let n = Number(prompt("Entrez un nombre positif (<100), 0 pour terminer : "));
  if (n === 0) break;
  if (n < 0) continue;
  if (n > 100) continue;
  somme += n;
  if (max === null || n > max) {
    max = n;
  }
}
console.log("Somme des valeurs valides :", somme);
if (max !== null) {
  console.log("Maximum des valeurs valides :", max);
} else {
  console.log("Aucune valeur valide saisie.");
}
//challenge 4 
let entier = prompt("Entrez un entier : ");
let inverse = entier.split('').reverse().join('');
console.log("L'entier inversé est :", inverse);