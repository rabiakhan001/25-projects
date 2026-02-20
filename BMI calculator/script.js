function calculateBMI() {
    const heightInput = document.getElementById("height").value;
    const weightInput = document.getElementById("weight").value;
    const result = document.getElementById("result");

    if (heightInput === "" || weightInput === "") {
        result.className = "text-danger";
        result.innerText = "Please enter both height and weight.";
        return;
    }

    const height = heightInput / 100; // convert cm to meters
    const weight = weightInput;

    const bmi = weight / (height * height);
    const bmiValue = bmi.toFixed(1);

    let status = "";
    let color = "";

    if (bmi < 18.5) {
        status = "Underweight";
        color = "text-warning";
    } else if (bmi < 24.9) {
        status = "Normal";
        color = "text-success";
    } else if (bmi < 29.9) {
        status = "Overweight";
        color = "text-warning";
    } else {
        status = "Obese";
        color = "text-danger";
    }

    result.className = color;
    result.innerHTML = `
        Your BMI is <strong>${bmiValue}</strong><br>
        Status: <strong>${status}</strong>
    `;
}
