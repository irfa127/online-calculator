function calculateBMI() {
    const weightInput = document.getElementById('weight').value;
    const heightInput = document.getElementById('height').value;
    const resultDiv = document.getElementById('result');

    if (!weightInput || !heightInput) {
        alert("Please enter both weight and height.");
        return;
    }

    const weight = parseFloat(weightInput);
    const heightCm = parseFloat(heightInput);
    const heightM = heightCm / 100;

    const bmi = weight / (heightM * heightM);
    const bmiValue = bmi.toFixed(2);

    let category = '';
    let colorClass = '';

    if (bmi < 18.5) {
        category = 'Underweight';
        colorClass = '#f1c40f'; // Yellow
    } else if (bmi >= 18.5 && bmi < 24.9) {
        category = 'Normal weight';
        colorClass = '#2ecc71'; // Green
    } else if (bmi >= 25 && bmi < 29.9) {
        category = 'Overweight';
        colorClass = '#e67e22'; // Orange
    } else {
        category = 'Obesity';
        colorClass = '#e74c3c'; // Red
    }

    resultDiv.style.display = 'block';
    resultDiv.innerHTML = `
        <h3>Your BMI is <span style="color: ${colorClass}">${bmiValue}</span></h3>
        <p>Category: <span style="font-weight: bold; color: ${colorClass}">${category}</span></p>
    `;
}
