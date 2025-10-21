const { add } = require('../calc');

describe('Addition Operator', () => {
  test('add two positive integers', () => {
    const result = add(2, 2);
    expect(result).toBe(4);
  });

  test('add two positive integers (fail)', () => {
    const result = add(3, 5);
    expect(result).toBe(7);
  });
});
