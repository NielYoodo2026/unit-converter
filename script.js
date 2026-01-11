function convertLength() {
    const meters = document.getElementById("lengthValue").value;
    document.getElementById("lengthResult").innerText =
        meters === "" ? "Please enter a value" : 
        `${meters} m = ${(meters / 1000).toFixed(3)} km`;
}

function convertTemp() {
    const celsius = document.getElementById("tempValue").value;
    document.getElementById("tempResult").innerText =
        celsius === "" ? "Please enter a value" :
        `${celsius} °C = ${((celsius * 9/5) + 32).toFixed(2)} °F`;
}

function convertWeight() {
    const kg = document.getElementById("weightValue").value;
    document.getElementById("weightResult").innerText =
        kg === "" ? "Please enter a value" :
        `${kg} kg = ${(kg * 1000).toFixed(2)} g`;
}

