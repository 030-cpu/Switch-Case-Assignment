// gym membership
const prompt= require('prompt-sync')();
let plan=prompt("Enter Plan Type: ");
let rate=parseInt(prompt("What's The Monthly rate?: "));
month=0;

switch(plan){
case "monthly":
    month=month+1;
    discount=0;
    total=month*rate+discount;
    console.log("The plan duration is "+month+" month(s) with an original cost of "+rate+", discount of "+discount+", and total of "+total);
    break;

    case "quarterly":
    month=month+3;
    discount=rate*.5;
    total=month*rate-discount;
    console.log("The plan duration is "+month+" month(s) with an original cost of "+rate+", discount of "+discount+", and total of "+total);
    break;

    case "semi-annual":
    month=month+6;
    discount=rate*.10;
    total=month*rate-discount;
    console.log("The plan duration is "+month+" month(s) with an original cost of "+rate+", discount of "+discount+", and total of "+total);
    break;

    case "annual":
    month=month+12;
    discount=rate*.20;
    total=month*rate-discount;
    console.log("The plan duration is "+month+" month(s) with an original cost of "+rate+", discount of "+discount+", and total of "+total);
    break;

    default:
    console.log("Unsupported Plan Type")

}