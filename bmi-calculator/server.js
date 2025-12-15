const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Middleware to parse form data
app.use(express.urlencoded({ extended: true }));

// Serve static files from the "public" folder
app.use(express.static('public'));

// 1. Route for the Home Page (GET /)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// 2. Fix: Handle incorrect direct GET access to /calculate-bmi
app.get('/calculate-bmi', (req, res) => {
    console.log("Redirecting incorrect GET access from /calculate-bmi to /");
    res.redirect(302, '/'); 
});

// 3. Route for BMI Calculation (POST /calculate-bmi)
app.post('/calculate-bmi', (req, res) => {
    const weight = parseFloat(req.body.weight);
    const heightCm = parseFloat(req.body.height);

    // Validation: Check if inputs are positive numbers
    if (isNaN(weight) || isNaN(heightCm) || weight <= 0 || heightCm <= 0) {
        return res.send("<h2>Please enter valid positive numbers for weight and height.</h2><a href='/'>Go Back</a>");
    }

    // BMI Formula: weight (kg) / height (m)^2
    const heightM = heightCm / 100;
    const bmi = (weight / (heightM * heightM)).toFixed(2);

    let category = "";
    let colorClass = "";

    if (bmi < 18.5) {
        category = "Underweight";
        colorClass = "underweight";
    } else if (bmi >= 18.5 && bmi <= 24.9) {
        category = "Normal weight";
        colorClass = "normal";
    } else if (bmi >= 25 && bmi <= 29.9) {
        category = "Overweight";
        colorClass = "overweight";
    } else {
        category = "Obese";
        colorClass = "obese";
    }

    // Send the result back as an HTML response (with CSS styling)
    res.send(`
        <link rel="stylesheet" href="style.css">
        <div class="container">
            <h1>Your Result</h1>
            <div class="result-box ${colorClass}">
                <p>Your BMI is: <strong>${bmi}</strong></p>
                <p>Category: <strong>${category}</strong></p>
            </div>
            <br>
            <a href="/">Calculate Again</a>
        </div>
    `);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});