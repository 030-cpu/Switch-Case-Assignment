// parking fee calculator
const prompt= require('prompt-sync')();
let vehicle=(prompt("Enter Vehicle Type: "));
let hours=parseInt(prompt("Enter Hours Parked: "));

switch(vehicle){
case "motorcycle":
    rate=2;
    total=hours*rate;
    break;

    case "car":
    rate=3;
    total=hours*rate;
    break;

    case "suv":
    rate=4;
    total=hours*rate;
    break;
    
    case "truck":
    rate=5;
    total=hours*rate;
    break;

    default:
    console.log("Unsupported vehicle or vehicle written incorrectly");
}

switch(true){
 case hours>5:
    total=total+10
    console.log("With a "+vehicle+" and "+hours+" hours parked, the total is "+total)
    break;
 case hours<=5:
    console.log("With a "+vehicle+" and "+hours+" hours parked, the total is "+total)
    break;
}

