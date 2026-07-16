const calcBtn = document.getElementById('calc-btn');
const resultDiv = document.getElementById('result');

calcBtn.addEventListener('click', function() {
    const b = parseFloat(document.getElementById('val-b').value);
    const c = parseFloat(document.getElementById('val-c').value);

    if (isNaN(b) || isNaN(c)) {
        resultDiv.innerHTML = "Please give valide input";
        resultDiv.style.color = "red";
        return; 
    }

    const discriminant = Math.pow(b, 2) - 4 * c;

    if (discriminant > 0) {
        const x1 = (-b + Math.sqrt(discriminant)) / 2;
        const x2 = (-b - Math.sqrt(discriminant)) / 2;
        
        resultDiv.innerHTML = `Two real solutions:<br>x₁ = ${x1.toFixed(2)}<br>x₂ = ${x2.toFixed(2)}`;
        resultDiv.style.color = "green";
        
    } else if (discriminant === 0) {
        // 1 διπλή ρίζα
        const x = -b / 2;
        resultDiv.innerHTML = `One real solution:<br>x = ${x.toFixed(2)}`;
        resultDiv.style.color = "blue";
        
    } else {
        resultDiv.innerHTML = "There are no real solutions (D < 0).";
        resultDiv.style.color = "red";
    }
});