
function ageCalculator(){
    let birthYearInput = prompt("Enter your birth year");
    let birthYear = parseFloat(birthYearInput);
    let currentYear = new Date().getFullYear();
    
    let age = currentYear - birthYear;

    document.getElementById("result").innerHTML =
    `Your age is: ${age}`
}