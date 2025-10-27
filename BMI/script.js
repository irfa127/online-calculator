
function BMIcaluculator(){
    let weightInput=prompt("enter your weight");
    let heightInput=prompt("enter your height");

    let weight=parseFloat(weightInput)
    let heightCm=parseFloat(heightInput)

    let height = heightCm / 100;

    BMI=weight/(height*height);

    document.getElementById("result").innerHTML =
    `your BMI is: ${BMI.toFixed(2)}`

}

