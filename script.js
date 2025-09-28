 let isMetric = true;
        
        // Toggle between metric and imperial units
        document.getElementById('metric-btn').addEventListener('click', function() {
            if (!isMetric) {
                isMetric = true;
                this.classList.add('active');
                document.getElementById('imperial-btn').classList.remove('active');
                document.getElementById('weight-label').textContent = 'Weight (kg)';
                document.getElementById('height-label').textContent = 'Height (cm)';
                document.getElementById('weight').placeholder = 'Enter weight in kg';
                document.getElementById('height').placeholder = 'Enter height in cm';
                clearResults();
            }
        });
        
        document.getElementById('imperial-btn').addEventListener('click', function() {
            if (isMetric) {
                isMetric = false;
                this.classList.add('active');
                document.getElementById('metric-btn').classList.remove('active');
                document.getElementById('weight-label').textContent = 'Weight (lbs)';
                document.getElementById('height-label').textContent = 'Height (in)';
                document.getElementById('weight').placeholder = 'Enter weight in lbs';
                document.getElementById('height').placeholder = 'Enter height in inches';
                clearResults();
            }
        });
        
        // Clear results when inputs change
        document.getElementById('weight').addEventListener('input', clearResults);
        document.getElementById('height').addEventListener('input', clearResults);
        document.getElementById('fullname').addEventListener('input', clearResults);
        document.getElementById('age').addEventListener('input', clearResults);
        
        // Allow Enter key to submit form
        document.getElementById('weight').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') submitForm();
        });
        
        document.getElementById('height').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') submitForm();
        });
        
        // Input validation to prevent XSS and injection
        document.getElementById('weight').addEventListener('input', function() {
            this.value = this.value.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1');
        });
        
        document.getElementById('height').addEventListener('input', function() {
            this.value = this.value.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1');
        });
        
        document.getElementById('age').addEventListener('input', function() {
            this.value = this.value.replace(/[^0-9]/g, '');
        });
        
        function clearResults() {
            document.getElementById('result-content').classList.remove('show');
            document.getElementById('results-placeholder').style.display = 'flex';
            document.getElementById('results-container').classList.remove('show');
            hideErrors();
        }
        
        function hideErrors() {
            document.getElementById('weight-error').style.display = 'none';
            document.getElementById('height-error').style.display = 'none';
            document.getElementById('name-error').style.display = 'none';
            document.getElementById('age-error').style.display = 'none';
        }
        
        function showError(elementId) {
            document.getElementById(elementId).style.display = 'flex';
        }
        
        function getCurrentDateTime() {
            const now = new Date();
            const day = String(now.getDate()).padStart(2, '0');
            const month = String(now.getMonth() + 1).padStart(2, '0');
            const year = now.getFullYear();
            const hours = String(now.getHours()).padStart(2, '0');
            const minutes = String(now.getMinutes()).padStart(2, '0');
            
            return `${day}-${month}-${year} at ${hours}:${minutes}`;
        }
        
        function submitForm() {
            hideErrors();
            
            const fullName = document.getElementById('fullname').value.trim();
            const age = parseInt(document.getElementById('age').value);
            const weight = parseFloat(document.getElementById('weight').value);
            const height = parseFloat(document.getElementById('height').value);
            
            // Input validation
            let hasError = false;
            
            if (!fullName) {
                showError('name-error');
                hasError = true;
            }
            
            if (!age || age <= 0 || age > 120) {
                showError('age-error');
                hasError = true;
            }
            
            if (!weight || weight <= 0 || weight > 1000) {
                showError('weight-error');
                hasError = true;
            }
            
            if (!height || height <= 0 || height > 300) {
                showError('height-error');
                hasError = true;
            }
            
            if (hasError) {
                clearResults();
                return;
            }
            
            // Show results container
            document.getElementById('results-container').classList.add('show');
            
            // Update date and time
            document.getElementById('current-datetime').textContent = getCurrentDateTime();
            
            let bmi;
            let status = '';
            let statusClass = '';
            let infoText = '';
            let detailsHTML = '';
            
            if (isMetric) {
                // Metric calculation: weight (kg) / [height (m)]²
                const heightM = height / 100;
                bmi = (weight / (heightM * heightM)).toFixed(1);
            } else {
                // Imperial calculation: [weight (lbs) / height (in)²] * 703
                bmi = ((weight / (height * height)) * 703).toFixed(1);
            }
            
            // BMI categories that match the visual scale exactly
            if (bmi < 18.5) {
                status = 'Underweight';
                statusClass = 'underweight';
                infoText = 'Underweight may indicate inadequate nutrition.';
                detailsHTML = `
                    <h4><i class="fas fa-info-circle"></i> Health Implications</h4>
                    <ul>
                        <li>Increased susceptibility to infections</li>
                        <li>Possible nutrient deficiencies</li>
                        <li>Lower energy levels</li>
                        <li>Potential for osteoporosis</li>
                    </ul>
                    <h4><i class="fas fa-utensils"></i> Recommendations</h4>
                    <ul>
                        <li>Increase calorie intake with healthy foods</li>
                        <li>Include protein-rich foods in your diet</li>
                        <li>Consider strength training to build muscle</li>
                        <li>Consult a healthcare provider if weight loss is unintentional</li>
                    </ul>
                `;
            } else if (bmi >= 18.5 && bmi <= 24.9) {
                status = 'Normal Weight';
                statusClass = 'normal';
                infoText = 'Congratulations! You have a healthy weight for your height.';
                detailsHTML = `
                    <h4><i class="fas fa-check-circle"></i> Health Status</h4>
                    <ul>
                        <li>Lower risk of weight-related health problems</li>
                        <li>Generally good energy levels</li>
                        <li>Better sleep quality</li>
                        <li>Reduced joint stress</li>
                    </ul>
                    <h4><i class="fas fa-dumbbell"></i> Maintenance Tips</h4>
                    <ul>
                        <li>Continue balanced diet and regular exercise</li>
                        <li>Monitor weight monthly to maintain range</li>
                        <li>Include both cardio and strength training</li>
                        <li>Stay hydrated and get adequate sleep</li>
                    </ul>
                `;
            } else if (bmi >= 25 && bmi <= 29.9) {
                status = 'Overweight';
                statusClass = 'overweight';
                infoText = 'Overweight may increase health risks.';
                detailsHTML = `
                    <h4><i class="fas fa-exclamation-circle"></i> Health Implications</h4>
                    <ul>
                        <li>Increased risk of hypertension</li>
                        <li>Higher chance of developing type 2 diabetes</li>
                        <li>Elevated cholesterol levels</li>
                        <li>Joint problems and sleep apnea</li>
                    </ul>
                    <h4><i class="fas fa-walking"></i> Recommendations</h4>
                    <ul>
                        <li>Gradual weight loss through diet and exercise</li>
                        <li>Reduce processed foods and sugary drinks</li>
                        <li>Increase daily physical activity</li>
                        <li>Consult healthcare provider for personalized plan</li>
                    </ul>
                `;
            } else {
                status = 'Obese';
                statusClass = 'obese';
                infoText = 'Obesity increases risk of serious health conditions.';
                detailsHTML = `
                    <h4><i class="fas fa-exclamation-triangle"></i> Health Implications</h4>
                    <ul>
                        <li>Significantly increased heart disease risk</li>
                        <li>High probability of type 2 diabetes</li>
                        <li>Increased cancer risk</li>
                        <li>Severe joint problems and mobility issues</li>
                    </ul>
                    <h4><i class="fas fa-heart"></i> Recommendations</h4>
                    <ul>
                        <li>Consult healthcare provider for weight management</li>
                        <li>Consider working with a dietitian</li>
                        <li>Start with low-impact exercises</li>
                        <li>Focus on sustainable lifestyle changes</li>
                    </ul>
                `;
            }
            
            // Display user information
            document.getElementById('user-name').textContent = fullName;
            document.getElementById('user-age').textContent = age;
            document.getElementById('user-weight').textContent = isMetric ? `${weight} kg` : `${weight} lbs`;
            document.getElementById('user-height').textContent = isMetric ? `${height} cm` : `${height} in`;
            
            // Display result
            const resultContent = document.getElementById('result-content');
            const bmiValue = document.getElementById('bmi-value');
            const bmiCategory = document.getElementById('bmi-category');
            const bmiDetails = document.getElementById('bmi-details');
            const bmiInfo = document.getElementById('bmi-info');
            
            bmiValue.textContent = bmi;
            bmiValue.className = `bmi-value ${statusClass}`;
            
            bmiCategory.textContent = status;
            bmiCategory.className = `bmi-category ${statusClass}-category`;
            
            bmiDetails.innerHTML = detailsHTML;
            
            bmiInfo.textContent = infoText;
            
            resultContent.className = `result-content show ${statusClass}-bg`;
            document.getElementById('results-placeholder').style.display = 'none';
        }
        
        function printResults() {
            window.print();
        }