// shipping cost calc (pounds)
const prompt= require('prompt-sync')();
let shipping=(prompt("Enter Your Shipping Zone: "));
let weight=parseFloat(prompt("Enter The Package Weight: "));

switch(shipping){
    case "local":
    rate=2.5;
    total=weight*rate;
    console.log("With "+shipping+" shipping and a package weight of "+weight+"lbs. The rate per pound is "+rate+" and the total is "+total);
    break;

    case "regional":
    rate=3.5;
    total=weight*rate;
    console.log("With "+shipping+" shipping and a package weight of "+weight+"lbs. The rate per pound is "+rate+" and the total is "+total);
    break;

    case "national":
    rate=5;
    total=weight*rate;
     console.log("With "+shipping+" shipping and a package weight of "+weight+"lbs. The rate per pound is "+rate+" and the total is "+total);
    break;
    
    case "international":
    rate=10;
    total=weight*rate;
    console.log("With "+shipping+" shipping and a package weight of "+weight+"lbs. The rate per pound is "+rate+" and the total is "+total);
    break;

    default:
    console.log("Invalid Shipping Zone");
}
