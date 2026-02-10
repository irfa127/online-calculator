function calculateAge() {
    const birthdateInput = document.getElementById('birthdate').value;
    const resultDiv = document.getElementById('result');

    if (!birthdateInput) {
        alert("Please select your date of birth.");
        return;
    }

    const birthDate = new Date(birthdateInput);
    const today = new Date();

    if (birthDate > today) {
        alert("Birth date cannot be in the future!");
        return;
    }

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    // Adjust if birth month is later in the year than current month
    if (months < 0 || (months === 0 && days < 0)) {
        years--;
        months += 12;
    }

    // Adjust days if birth day is later in the month than current day
    if (days < 0) {
        const prevMonth = new Date(today.getFullYear(), today.getMonth() - 1, 0);
        days += prevMonth.getDate();
        months--;
    }

    resultDiv.style.display = 'block';
    resultDiv.innerHTML = `
        <h3>You are <span style="color: #ff8a65">${years}</span> years old.</h3>
        <p>And exactly <span style="color: #ff8a65">${months}</span> months and <span style="color: #ff8a65">${days}</span> days.</p>
    `;
}