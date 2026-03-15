document.addEventListener('DOMContentLoaded', function() {
 
    const calcBtn = document.getElementById('calcBtn');
    const calc_again = document.getElementById('calc-again');
    
    calcBtn.addEventListener('click', function() {
        
        const dataInput = document.getElementById('dataInput').value;
        const unitInput = document.getElementById('dataInput_unit').value;
        const errorMsg = document.getElementById('errorMsg');
        const resultsSection = document.getElementById('results');
        
        errorMsg.style.display = 'none';
        resultsSection.style.display = 'none';

        const rawArray = dataInput.split(/[\s,]+/);
        
        const data = [];
        for (let i = 0; i < rawArray.length; i++) {
            const num = parseFloat(rawArray[i]);
            if (!isNaN(num)) {
                data.push(num);
            }
        }

        const n = data.length;

        if (n < 2) {
            errorMsg.textContent = '請至少輸入兩筆有效的數字數據！';
            errorMsg.style.display = 'block';
            return; 
        }


        let sum = 0;
        for (let i = 0; i < n; i++) {
            sum += data[i];
        }
        const mean = sum / n;

        let varianceSum = 0;
        for (let i = 0; i < n; i++) {
            varianceSum += Math.pow(data[i] - mean, 2);
        }
        const sd = Math.sqrt(varianceSum / (n - 1));

        const ua = sd / Math.sqrt(n);

        let ub = 0;
        const unitValue = parseFloat(unitInput);
        
        if (!isNaN(unitValue) && unitValue > 0) {
            ub = unitValue / (2 * Math.sqrt(3));
        } else if (unitInput.trim() !== "") {
            errorMsg.textContent = '儀器最小單位請輸入有效的數字！';
            errorMsg.style.display = 'block';
            return;
        }

        const uc = Math.sqrt(Math.pow(ua, 2) + Math.pow(ub, 2));

        document.getElementById('resCount').textContent = n;
        document.getElementById('resMean').textContent = mean.toFixed(5);
        document.getElementById('resSD').textContent = sd.toFixed(5);
        document.getElementById('resUA').textContent = ua.toFixed(5);
        document.getElementById('resUB').textContent = ub.toFixed(5);
        document.getElementById('resUC').textContent = uc.toFixed(5);
        document.getElementById('resfinal').textContent = `${mean.toFixed(5)} ± ${uc.toFixed(5)} `;

        resultsSection.style.display = 'block';
    });

    calc_again.addEventListener('click', function() {
        const dataInput = document.getElementById('dataInput');
        dataInput.value = '';

        document.getElementById('dataInput_unit').value = '';

        document.getElementById('results').style.display = 'none';
        document.getElementById('errorMsg').style.display = 'none';

        dataInput.focus();
    });
});