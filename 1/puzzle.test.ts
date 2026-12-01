import { findMostLeastCommonAndMultiply, inputArray } from "./puzzle";

describe('Puzzle 1: Dusty Shed', () => {
  test('Receives array of numbers and returns multiplication of most common numbers', () => {
    expect(findMostLeastCommonAndMultiply(inputArray, 'most')).toBe(59343240);
  });

  test('Receives array of numbers and returns multiplication of least common numbers', () => {
    expect(findMostLeastCommonAndMultiply(inputArray, 'least')).toBe(305154080);
  });
});