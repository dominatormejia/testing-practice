import {
  caesarCipher,
  Calculator,
  capitalize,
  reverseString,
  analyzeArray,
} from "./greeting";

test("capitalize the string", () => {
  expect(capitalize("hello")).toBe("Hello");
});

test("handles empty string", () => {
  expect(capitalize("")).toBe("");
});

test("reverse the string", () => {
  expect(reverseString("hello")).toBe("olleh");
});

test("reverse the string, with capitals", () => {
  expect(reverseString("raceCar")).toBe("raCecar");
});

describe("My Calculator", () => {
  let calculator;

  beforeEach(() => {
    calculator = new Calculator();
  });

  test("adding", () => {
    expect(calculator.add(1, 2)).toBe(3);
  });
  test("subtracting", () => {
    expect(calculator.subtract(1, 2)).toBe(-1);
  });
  test("dividing", () => {
    expect(calculator.divide(4, 2)).toBe(2);
  });
  test("multiplying", () => {
    expect(calculator.multiply(2, 2)).toBe(4);
  });
});

describe("Caesar's Cipher", () => {
  test("testing general shifting", () => {
    expect(caesarCipher("abc", 3)).toBe("def");
  });

  test("testing general shifting #2", () => {
    expect(caesarCipher("jhk", 3)).toBe("mkn");
  });

  test("wrapping from z to a", () => {
    expect(caesarCipher("xyz", 3)).toBe("abc");
  });

  test("case preservation", () => {
    expect(caesarCipher("HeLLo", 3)).toBe("KhOOr");
  });

  test("punctuation", () => {
    expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
  });
});

describe("Analyze Array", () => {
  test("testing object return", () => {
    expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
      average: 4,
      min: 1,
      max: 8,
      length: 6,
    });
  });

  test("testing object return #2", () => {
    expect(analyzeArray([3, 3, 3, 4, 6, 5])).toEqual({
      average: 4,
      min: 3,
      max: 6,
      length: 6,
    });
  });
});
