# Particle Waveform Analyzer

A web-based tool to calculate the de Broglie wavelength.

## Technical Details
- **Formula**: λ = h / (m * v)
- **Inputs**: Mass (kg), Velocity (m/s).
- **Classification**: Determines if the object is Quantum or Classical based on its wavelength compared to atomic dimensions (1e-10 m).

## Implementation
Built with vanilla JavaScript, HTML5, and CSS3. Features a clean, responsive interface and scientific notation formatting for results.	

## Usage
1. **Clone or Download**: Fork this repository and open `index.html` in any modern web browser.
2. **Enter Data**: 
   - Input your name for personalization.
   - Enter the **Mass** of the object in kilograms (use scientific notation for small particles, e.g., `9.1e-31`).
   - Enter the **Velocity** in meters per second (e.g., `2e6`).
3. **Analyze**: Click "Run Analysis" to see the calculated de Broglie wavelength and the scale classification.

## Test Examples
To verify the logic, you can use these values:
- **Electron**: Mass `9.1e-31`, Velocity `2.2e6` → Result: **Quantum-scale** (Wavelength ≈ 3.3e-10 m).
- **Macro Object**: Mass `0.15` (baseball), Velocity `40` → Result: **Classical-scale** (Wavelength ≈ 1.1e-34 m).
