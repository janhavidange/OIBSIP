
const temperatureInput = document.getElementById("temperature");
const unitSelect = document.getElementById("unit");
const convertBtn = document.getElementById("convertBtn");
const result = document.getElementById("result");

convertBtn.addEventListener("click", function () {
    const temperature = parseFloat(temperatureInput.value);
    const unit = unitSelect.value;

    if (temperatureInput.value.trim() === "" || !Number.isFinite(temperature)) {
        result.textContent = "Please enter a valid temperature!";
        return;
    }

    let celsius, fahrenheit, kelvin;

    // Convert the input into all three units
    if (unit === "celsius") {
        celsius = temperature;
        fahrenheit = (temperature * 9 / 5) + 32;
        kelvin = temperature + 273.15;
    } 
    else if (unit === "fahrenheit") {
        fahrenheit = temperature;
        celsius = (temperature - 32) * 5 / 9;
        kelvin = celsius + 273.15;
    } 
    else {
        kelvin = temperature;
        celsius = temperature - 273.15;
        fahrenheit = (celsius * 9 / 5) + 32;
    }

    if (kelvin < 0) {
        result.textContent = "Temperature cannot be below absolute zero!";
        return;
    }

    // Display the converted values
    result.innerHTML = `
        Celsius: ${celsius.toFixed(2)} °C<br>
        Fahrenheit: ${fahrenheit.toFixed(2)} °F<br>
        Kelvin: ${kelvin.toFixed(2)} K
    `;
});
