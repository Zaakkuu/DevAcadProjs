/* eslint-disable no-unused-vars */
export function getMatrix(n) {
    return Array(n).fill().map(() => Array(n).fill(0));
}
//Makes a new array with n and then fills. map then turns the undefined values into zeros

export function updateMatrix(matrix, coords, value) {
    const [row, col] = coords;
    const newMatrix = matrix.map(arr => [...arr] );
    newMatrix[row][col] = value;
    return newMatrix;
}
