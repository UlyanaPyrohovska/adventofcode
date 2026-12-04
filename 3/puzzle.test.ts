import { findRotatedSquares, findSymmetricalSquares, readAndParseInput } from "./puzzle";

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
    expect(findSymmetricalSquares('./input.txt')).toBe(334);
  });

  test('url of the map input and calculates the amount of trees grid-alligned and diagonal', () => {
    expect(findRotatedSquares('./test_cases_1/1.txt')).toBe(1);
    expect(findRotatedSquares('./test_cases_2/1.txt')).toBe(1);
    expect(findRotatedSquares('./test_cases_2/2.txt')).toBe(1);
    expect(findRotatedSquares('./test_cases_2/3.txt')).toBe(1);
    expect(findRotatedSquares('./test_cases_2/4.txt')).toBe(6);
    expect(findRotatedSquares('./test_cases_2/5.txt')).toBe(5);
    expect(findRotatedSquares('./test_cases_2/6.txt')).toBe(196);
    expect(findRotatedSquares('./input.txt')).toBe(1620);
  });
});