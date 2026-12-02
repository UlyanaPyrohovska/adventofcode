import { calculateSteps, rearrangeInstructions, inputArray } from "./puzzle";

describe('Puzzle 2: Fulminating Farmland', () => {
  test('Receives array of directions and returns the calculation of the path', () => {
    expect(calculateSteps(inputArray, 'r')).toBe(3315);
  });

  test('Receives array of directions rearranges it and returns the calculation of the path', () => {
    expect(rearrangeInstructions(inputArray, 'r')).toBe(5407);
  });
});