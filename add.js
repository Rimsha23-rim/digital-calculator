const readlineSyn=require("readline-sync");
const chalk=require("chalk");

console.log(chalk.blue.bold("===Digital Calculator==="));

let num1=readlineSyn.questionFloat(chalk.yellow("Enter First Number: "));
let num2=readlineSyn.questionFloat(chalk.yellow("Enter Second Number: "));

console.log(chalk.yellow("\nSelect an operation: "));
console.log("1. Addition");
console.log("2. Multiplication");
console.log("3. Subtraction");
console.log("4. Division");

let choice= 
readlineSyn.questionFloat(chalk.yellow("\nEnter Your Choice: "));

if (choice===1) {
    console.log(chalk.green("Result:"),num1+num2);
}
else if (choice===2) {
    console.log(chalk.green("Result:"),num1*num2);
}
else if (choice===3) {
    console.log(chalk.green("Result:"),num1-num2);
}
else if (choice===4) {
    console.log(chalk.green("Result:"),num1/num2);
}
else{
    console.log(chalk.red("Invalid choice"));
}









