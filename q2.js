// season finder
const prompt= require('prompt-sync')();
let season=(prompt("Enter The Month: "));

switch(season){
    case "December":
    case "January":
    case "Febuary":
    console.log("The Season is Winter");
    break;

    case "March":
    case "April":
    case "May":
    console.log("The Season is Spring");
    break;

    case "June":
    case "July":
    case "August":
    console.log("The Season is Summer");
    break;

    case "September":
    case "October":
    case "November":
    console.log("The Season is Fall");
    break;
    default:
    console.log("Month Invalid")
}