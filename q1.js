// coffee size pricing
const prompt= require('prompt-sync')();
let size=(prompt("Enter Size of Coffee: "));

switch (size){
    case "small":
    console.log("Price: 2.50");
    break;
    case "medium":
    console.log("Price: 3.50");
    break;
    case "large":
    console.log("Price: 4.25");
    break;
    case "extra large":
    console.log("Price: 5.00");
    break;
    default:
    console.log("Incorrect Size");
}