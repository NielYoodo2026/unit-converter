const units = {
    length: { m: 1, km: 1000, ft: 0.3048, in: 0.0254 },
    mass: { kg: 1, g: 0.001, lb: 0.453592, oz: 0.0283495 },
    temp: 'special' // Temperature requires formulas, not just ratios
};

const categorySelect = document.getElementById('unitCategory');
const fromUnit = document.getElementById('fromUnit');
const toUnit = document.getElementById('toUnit');
const inputVal = document.getElementById('inputValue');
const outputVal = document.getElementById('outputValue');

// Populate dropdowns based on category
function updateUnits() {
    const cat = categorySelect.value;
    const options = Object.keys(units[cat] === 'special' ? {C:1, F:1, K:1} : units[cat]);
    
    [fromUnit, toUnit].forEach(select => {
        select.innerHTML = options.map(u => `<option value="${u}">${u}</option>`).join('');
    });
    calculate();
}

function calculate() {
    const value = parseFloat(inputVal.value);
    if (isNaN(value)) { outputVal.value = ""; return; }

    const cat = categorySelect.value;
    const from = fromUnit.value;
    const to = toUnit.value;

    if (cat === 'temp') {
        outputVal.value = convertTemp(value, from, to).toFixed(2);
    } else {
        const valueInBase = value * units[cat][from];
        const result = valueInBase / units[cat][to];
        outputVal.value = result.toFixed(4);
    }
}

function convertTemp(val, from, to) {
    let celsius;
    if (from === 'C') celsius = val;
    else if (from === 'F') celsius = (val - 32) * 5/9;
    else celsius = val - 273.15;

    if (to === 'C') return celsius;
    if (to === 'F') return (celsius * 9/5) + 32;
    return celsius + 273.15;
}

// Favorites Logic
document.getElementById('saveFav').addEventListener('click', () => {
    const text = `${inputVal.value} ${fromUnit.value} ➔ ${outputVal.value} ${toUnit.value}`;
    const li = document.createElement('li');
    li.textContent = text;
    document.getElementById('favList').prepend(li);
});

categorySelect.addEventListener('change', updateUnits);
[inputVal, fromUnit, toUnit].forEach(el => el.addEventListener('input', calculate));

updateUnits(); // Initialize