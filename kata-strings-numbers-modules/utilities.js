/* eslint-disable no-unused-vars */

export function getType(thing) {
  return typeof thing
}

export function isNumber(thing) {
  return typeof thing === 'number'
}

export function toNumber(str) {
  return Number(str)
}

export function isStringNumber(str) {
  //I cant do this one for the life of me
}

export function sum(a, b) {
  return a + b;
}

export function addStrings(a, b) {
  return String(Number(a) + Number(b));
}

export function addNumbersOrStrings(a, b) {
  const sum = Number(a) + Number(b);
  
  if (typeof a === 'string' || typeof b === 'string') {
    return String(sum);
  } else {
    return sum;
  }
}

export function hasComma(str) {
  return str.includes(',');
}

export function splitStringByCommas(str) {
  return str.split(',');
}

export function isEmail(str) {}

export function countIf(array, fn) {}
