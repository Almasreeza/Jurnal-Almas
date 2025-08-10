let currentRows = 2;
let currentCols = 2;

function createMatrices() {
    const rows = parseInt(document.getElementById('rows').value);
    const cols = parseInt(document.getElementById('cols').value);
    
    if (rows < 1 || rows > 5 || cols < 1 || cols > 5) {
        alert('Ukuran matriks harus antara 1x1 dan 5x5');
        return;
    }
    
    currentRows = rows;
    currentCols = cols;
    
    createMatrixGrid('matrixA', rows, cols);
    createMatrixGrid('matrixB', rows, cols);
}

function createMatrixGrid(containerId, rows, cols) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    const grid = document.createElement('div');
    grid.className = 'matrix-grid';
    grid.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
    
    for (let i = 0; i < rows * cols; i++) {
        const input = document.createElement('input');
        input.type = 'number';
        input.step = 'any';
        input.value = '0';
        input.dataset.row = Math.floor(i / cols);
        input.dataset.col = i % cols;
        grid.appendChild(input);
    }
    
    container.appendChild(grid);
}

function getMatrixValues(containerId) {
    const inputs = document.querySelectorAll(`#${containerId} input`);
    const matrix = [];
    
    for (let i = 0; i < currentRows; i++) {
        matrix[i] = [];
        for (let j = 0; j < currentCols; j++) {
            const index = i * currentCols + j;
            matrix[i][j] = parseFloat(inputs[index].value) || 0;
        }
    }
    
    return matrix;
}

function displayResult(matrix, title = 'Hasil') {
    const resultDiv = document.getElementById('result');
    
    if (typeof matrix === 'number') {
        resultDiv.innerHTML = `<h3>${title}</h3><p class="success">Hasil: ${matrix}</p>`;
        return;
    }
    
    if (!Array.isArray(matrix) || matrix.length === 0) {
        resultDiv.innerHTML = `<p class="error">Tidak ada hasil untuk ditampilkan</p>`;
        return;
    }
    
    let html = `<h3>${title}</h3><div class="result-matrix" style="grid-template-columns: repeat(${matrix[0].length}, 1fr);">`;
    
    for (let i = 0; i < matrix.length; i++) {
        for (let j = 0; j < matrix[i].length; j++) {
            html += `<div class="result-cell">${matrix[i][j].toFixed(2)}</div>`;
        }
    }
    
    html += '</div>';
    resultDiv.innerHTML = html;
}

function performOperation(operation) {
    const matrixA = getMatrixValues('matrixA');
    const matrixB = getMatrixValues('matrixB');
    
    try {
        let result;
        
        switch (operation) {
            case 'add':
                if (currentRows !== currentRows || currentCols !== currentCols) {
                    throw new Error('Ukuran matriks harus sama untuk penjumlahan');
                }
                result = addMatrices(matrixA, matrixB);
                displayResult(result, 'Hasil Penjumlahan');
                break;
                
            case 'subtract':
                if (currentRows !== currentRows || currentCols !== currentCols) {
                    throw new Error('Ukuran matriks harus sama untuk pengurangan');
                }
                result = subtractMatrices(matrixA, matrixB);
                displayResult(result, 'Hasil Pengurangan');
                break;
                
            case 'multiply':
                if (currentCols !== currentRows) {
                    throw new Error('Jumlah kolom Matriks A harus sama dengan jumlah baris Matriks B');
                }
                result = multiplyMatrices(matrixA, matrixB);
                displayResult(result, 'Hasil Perkalian');
                break;
                
            case 'determinant':
                if (currentRows !== currentCols) {
                    throw new Error('Matriks harus persegi untuk menghitung determinan');
                }
                const detA = calculateDeterminant(matrixA);
                const detB = calculateDeterminant(matrixB);
                displayResult(`Determinan Matriks A: ${detA}<br>Determinan Matriks B: ${detB}`, 'Determinan');
                break;
        }
    } catch (error) {
        document.getElementById('result').innerHTML = `<p class="error">Error: ${error.message}</p>`;
    }
}

function addMatrices(a, b) {
    const result = [];
    for (let i = 0; i < a.length; i++) {
        result[i] = [];
        for (let j = 0; j < a[i].length; j++) {
            result[i][j] = a[i][j] + b[i][j];
        }
    }
    return result;
}

function subtractMatrices(a, b) {
    const result = [];
    for (let i = 0; i < a.length; i++) {
        result[i] = [];
        for (let j = 0; j < a[i].length; j++) {
            result[i][j] = a[i][j] - b[i][j];
        }
    }
    return result;
}

function multiplyMatrices(a, b) {
    const result = [];
    for (let i = 0; i < a.length; i++) {
        result[i] = [];
        for (let j = 0; j < b[0].length; j++) {
            let sum = 0;
            for (let k = 0; k < a[0].length; k++) {
                sum += a[i][k] * b[k][j];
            }
            result[i][j] = sum;
        }
    }
    return result;
}

function calculateDeterminant(matrix) {
    const n = matrix.length;
    
    if (n === 1) return matrix[0][0];
    if (n === 2) return matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0];
    
    let det = 0;
    for (let i = 0; i < n; i++) {
        const subMatrix = [];
        for (let j = 1; j < n; j++) {
            subMatrix[j - 1] = [];
            for (let k = 0; k < n; k++) {
                if (k !== i) {
                    subMatrix[j - 1].push(matrix[j][k]);
                }
            }
        }
        det += matrix[0][i] * calculateDeterminant(subMatrix) * (i % 2 === 0 ? 1 : -1);
    }
    
    return det;
}

// Initialize with default 2x2 matrices
document.addEventListener('DOMContentLoaded', function() {
    createMatrices();
});
