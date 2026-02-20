const units = {
    length: ["Meter", "Kilometer", "Centimeter"],
    weight: ["Gram", "Kilogram"],
    temperature: ["Celsius", "Fahrenheit"]
};

const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");

updateUnits();

function updateUnits() {
    const type = document.getElementById("unitType").value;

    fromUnit.innerHTML = "";
    toUnit.innerHTML = "";

    units[type].forEach(unit => {
        fromUnit.innerHTML += `<option value="${unit}">${unit}</option>`;
        toUnit.innerHTML += `<option value="${unit}">${unit}</option>`;
    });
}

function convertUnit() {
    const value = parseFloat(document.getElementById("inputValue").value);
    const type = document.getElementById("unitType").value;
    const from = fromUnit.value;
    const to = toUnit.value;

    if (isNaN(value)) {
        document.getElementById("resultText").innerText = "Please enter a value";
        return;
    }

    let result = value;

    // Length Conversion
    if (type === "length") {
        if (from === "Meter" && to === "Kilometer") result = value / 1000;
        if (from === "Meter" && to === "Centimeter") result = value * 100;
        if (from === "Kilometer" && to === "Meter") result = value * 1000;
        if (from === "Centimeter" && to === "Meter") result = value / 100;
    }

    // Weight Conversion
    if (type === "weight") {
        if (from === "Gram" && to === "Kilogram") result = value / 1000;
        if (from === "Kilogram" && to === "Gram") result = value * 1000;
    }

    // Temperature Conversion
    if (type === "temperature") {
        if (from === "Celsius" && to === "Fahrenheit")
            result = (value * 9/5) + 32;
        if (from === "Fahrenheit" && to === "Celsius")
            result = (value - 32) * 5/9;
    }

    document.getElementById("resultText").innerText =
        `${value} ${from} = ${result.toFixed(2)} ${to}`;
}
