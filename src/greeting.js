export const greeting = "Hello, Odinite!";

export function capitalize(string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

export function reverseString(string) {
  return string.split("").reverse().join("");
}

export class Calculator {
  constructor(a, b) {
    this.a = a;
    this.b = b;
  }

  add(a, b) {
    return a + b;
  }

  subtract(a, b) {
    return a - b;
  }

  divide(a, b) {
    return a / b;
  }

  multiply(a, b) {
    return a * b;
  }
}

export function caesarCipher(input, shift) {
  const alphabet = [
    "a",
    "b",
    "c",
    "d",
    "e",
    "f",
    "g",
    "h",
    "i",
    "j",
    "k",
    "l",
    "m",
    "n",
    "o",
    "p",
    "q",
    "r",
    "s",
    "t",
    "u",
    "v",
    "w",
    "x",
    "y",
    "z",
  ];
  const splitArray = input.split("");
  let finalString = "";

  let i = 0;
  while (i < splitArray.length) {
    let current = splitArray[i];
    let capital = current === current.toUpperCase();
    let lower = current.toLowerCase();

    if (!alphabet.includes(lower)) {
      finalString += current;
      i++;
      continue;
    }

    let newIndex = (alphabet.indexOf(lower) + shift) % 26;

    if (capital) {
      let reCapital = alphabet[newIndex];
      finalString += reCapital.toUpperCase();
      i++;
      continue;
    }

    finalString += `${alphabet[newIndex]}`;
    i++;
  }

  return finalString;
}

export function analyzeArray(array) {
  let sortedArray = array.sort(compareNumbers);

  let i = 0;
  let total = 0;
  let average = 0;
  while (i < array.length) {
    total += array[i];
    average = total / array.length;
    i++;
  }

  let object = {
    average: average,
    min: sortedArray[0],
    max: sortedArray[array.length - 1],
    length: array.length,
  };

  return object;
}

function compareNumbers(a, b) {
  return a - b;
}
