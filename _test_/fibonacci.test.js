import { fibs, fibsRec } from '../fibonacci.js';

test('fibs iterative returns correct Fibonacci sequence for n=8', () => {
  expect(fibs(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
});

test('fibsRec recursive returns correct Fibonacci sequence for n=8', () => {
  expect(fibsRec(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
});
