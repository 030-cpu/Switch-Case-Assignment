// salary bonus calculator
const prompt= require('prompt-sync')();
let level=(prompt("Enter Your Employee Level: "));
let salary=parseInt(prompt("Enter Your Base Salary: "));
let bonus=0;

switch(level){
    case "junior":
    bonus=salary*.05
    total=salary+bonus
    console.log("Your Total Salary is "+total);
    break;

    case "mid":
    bonus=salary*.10
    total=salary+bonus
    console.log("Your Total Salary is "+total);
    break;

    case "senior":
    bonus=salary*.15
    total=salary+bonus
    console.log("Your Total Salary is "+total);
    break;
    
    case "lead":
    bonus=salary*.20
    total=salary+bonus
    console.log("Your Total Salary is "+total);
    break;

    default:
    console.log("Your Total Salary is "+salary);
}
