
function EMIcaluculator(){
    let principleInput=prompt("Enter your principle amount")
    let taxInput=prompt("enter your percentage")
    let yearInput=prompt("enter your year")

    let amount=parseFloat(principleInput)
    let rent=parseFloat(taxInput)
    let year=parseFloat(yearInput)
    let r = rent/ (12 * 100);   
    let n = year* 12;  

    let emi;
if (amount === 0) {
  emi = amount/ year;
  
} else {
  emi = amount* (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
}



    document.getElementById("result").innerHTML=
    `Your EMI IS: ${emi.toFixed(2)}`
}