import { findSymmetricalSquares, readAndParseInput } from "./puzzle";

describe('Puzzle 3: Foggy Forest', () => {
  test('Receives url of the map input and calculates the amount of trees grid-alligned', () => {
    expect(findSymmetricalSquares('./test_cases_1/1.txt')).toBe(1);
    expect(findSymmetricalSquares('./test_cases_1/2.txt')).toBe(1);
    expect(findSymmetricalSquares('./test_cases_1/3.txt')).toBe(1);
    expect(findSymmetricalSquares('./test_cases_1/4.txt')).toBe(1);
    expect(findSymmetricalSquares('./test_cases_1/5.txt')).toBe(2);
    expect(findSymmetricalSquares('./test_cases_1/6.txt')).toBe(2);
    expect(findSymmetricalSquares('./test_cases_1/7.txt')).toBe(2);
    expect(findSymmetricalSquares('./test_cases_1/8.txt')).toBe(2);
    expect(findSymmetricalSquares('./test_cases_1/9.txt')).toBe(5);
    expect(findSymmetricalSquares('./test_cases_1/10.txt')).toBe(30);
  });

//   test('Receives array of directions rearranges it and returns the calculation of the path', () => {
//     expect(rearrangeInstructions(inputArray, 'r')).toBe(5407);
//   });
});