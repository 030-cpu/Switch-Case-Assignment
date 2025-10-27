// currency converter
const prompt= require('prompt-sync')();
let usd=parseFloat(prompt("Enter Amount In USD: "));
let target=(prompt("Enter Target Currency: "));

switch(target){
case "EUR":
    rate=.93;
    total=usd*rate;
    console.log(usd+"$ converts into "+total+"€")
    break;

    case "GBP":
    rate=.80;
    total=usd*rate;
    console.log(usd+"$ converts into "+total+"£")
    break;

    case "JPY":
    rate=150.20;
    total=usd*rate;
    console.log(usd+"$ converts into "+total+"¥")
    break;
    
    case "AUD":
    rate=1.52;
    total=usd*rate;
    console.log(usd+"$ converts into "+total+"AU$")
    break;

    default:
    console.log("Unsupported or Incorrect Target Currency");
}