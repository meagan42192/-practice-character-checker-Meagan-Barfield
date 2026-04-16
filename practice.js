const readline = require('readline-sync');

let color = readline.question("Hello! What is your favorite color? ");
let index = readline.question("Please chose an index number for the chose color. ");
let selection = color[index];
console.log("Your favorite color is" + " " + color + " " + "and the index you chose is" + " " + selection);



