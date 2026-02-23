function analyze() {
    const name = document.getElementById('userName').value;
    const m = parseFloat(document.getElementById('mass').value);
    const v = parseFloat(document.getElementById('velocity').value);
    const h = 6.626e-34; // Planck constant

    if (!name || isNaN(m) || isNaN(v) || m <= 0 || v <= 0) {
        alert("Invalid input data.");
        return;
    }

    const wavelength = h / (m * v);
    const resultsDiv = document.getElementById('results');
    resultsDiv.style.display = "block";

    document.getElementById('greeting').innerText = `Analysis for ${name}:`;
    document.getElementById('wvValue').innerText = `${wavelength.toExponential(3)} m`;

    const classification = document.getElementById('classification');
    const description = document.getElementById('description');

    // Logic: if wavelength is larger than typical atomic size (1e-10 m)
    if (wavelength > 1e-10) {
        classification.innerText = "Quantum-scale";
        description.innerText = "The object exhibits significant wave-like properties.";
    } else {
        classification.innerText = "Classical-scale";
        description.innerText = "Wave-particle duality is negligible. Newtonian physics applies.";
    }
}
