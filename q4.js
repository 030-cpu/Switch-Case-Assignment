// programming language
const prompt= require('prompt-sync')();
let extension=(prompt("Enter File Extension: "));

switch (extension){
    case ".js":
    console.log("Language: JavaScript");
    break;

    case ".py":
    console.log("Language: Python");
    break;

    case ".java":
    console.log("Language: Java");
    break;

    case ".cpp":
    console.log("Language: C++");
    break;

    case ".html":
    console.log("Language: HyperText Markup Language");
    break;

    default:
    console.log("Unrecognized or Inncorect File Extension");
}