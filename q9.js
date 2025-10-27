// temperature converter with operations
const prompt= require('prompt-sync')();
let temp=parseInt(prompt("What's The Temperature Value: "));
let conversion=prompt("Enter Conversion Type: ");

switch(conversion){
case "celsius to fahrenheit":
f= (temp*9/5)+32
console.log(temp+"C converts to "+f+"F")
break;

case "fahrenheit to celsius":
c=(temp-32)*5/9
console.log(temp+"F converts to "+c+"C")

break;
default:
console.log("Incorrect conversion type")
}