const fs = require('fs');

// Load the JSON file
const rawData = fs.readFileSync('Data.json');
const data = JSON.parse(rawData);

// Extract n
const n = data.keys.n;

// Function to decode values from their base to decimal
function decodeValue(obj) {
    return parseInt(obj.value, parseInt(obj.base));
}

// Decode all points
const points = [];
for (let key in data) {
    if (key !== "keys") {
        points.push({
            x: parseInt(key),
            y: decodeValue(data[key])
        });
    }
}

// Use first 3 points to form equations
const eq1 = points[0];
const eq2 = points[1];
const eq3 = points[2];

// Solve for a, b, c using Cramer's rule
const A = [
    [Math.pow(eq1.x, n), Math.pow(eq1.x, n-1), 1],
    [Math.pow(eq2.x, n), Math.pow(eq2.x, n-1), 1],
    [Math.pow(eq3.x, n), Math.pow(eq3.x, n-1), 1]
];

const B = [eq1.y, eq2.y, eq3.y];

function determinant3x3(m) {
    return m[0][0]*m[1][1]*m[2][2] + m[0][1]*m[1][2]*m[2][0] + m[0][2]*m[1][0]*m[2][1]
         - m[0][2]*m[1][1]*m[2][0] - m[0][1]*m[1][0]*m[2][2] - m[0][0]*m[1][2]*m[2][1];
}

// Replace column for Cramer's rule
function replaceColumn(matrix, column, values) {
    return matrix.map((row, i) => row.map((val, j) => j === column ? values[i] : val));
}

const detA = determinant3x3(A);
const detA1 = determinant3x3(replaceColumn(A, 0, B));
const detA2 = determinant3x3(replaceColumn(A, 1, B));
const detA3 = determinant3x3(replaceColumn(A, 2, B));

const a = detA1 / detA;
const b = detA2 / detA;
const c = detA3 / detA;

// Print the decoded y values
console.log("Decoded Y values:");
points.forEach(p => console.log(`x=${p.x}, y=${p.y}`));

console.log("\nEquations:");
console.log(`1) ${a}*x^${n} + ${b}*x^${n-1} + ${c} = ${eq1.y}`);
console.log(`2) ${a}*x^${n} + ${b}*x^${n-1} + ${c} = ${eq2.y}`);
console.log(`3) ${a}*x^${n} + ${b}*x^${n-1} + ${c} = ${eq3.y}`);

console.log(`\nConstant c = ${c}`);
