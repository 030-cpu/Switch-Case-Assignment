// movie rating guide
const prompt= require('prompt-sync')();
let name=(prompt("Enter Movie Name: "));
let rating=(prompt("Enter Movie rating: "));

switch (rating){
    case "G":
    console.log("G (General Audiences)");
    break;

    case "PG":
    console.log("PG (Parental Guidance Suggested)");
    break;

    case "PG-13":
    console.log("PG-13 (Parents Strongly Cautioned)");
    break;

    case "R":
    console.log("R (Restricted: Under 17 requires accompanying parent or adult guardian)");
    break;

    case "NC-17":
    console.log("NC-17 (No one 17 and under admitted)");
    break;

    default:
    console.log("Rating Incorrect");
}