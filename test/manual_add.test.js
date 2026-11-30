import add from '../src/add.js';

describe('add.js manual test cases', () => {
  test('TN-18: given two positive values, returns the added sum', () => {
    expect(add(1, 1)).toBe(2);
  });

  test('TN-19: given two negative values, returns the added sum', () => {
    expect(add(-1, -1)).toBe(-2);
  });

  test('TN-20: given two 0 values, returns the added sum', () => {
    expect(add(0, 0)).toBe(0);
  });

  test('TN-21: given a single value, returns the value', () => {
    expect(add(5, 0)).toBe(5);
  });

  test('TN-22: given prices from cart items, returns the prices added together', () => {
    const banana = { name: 'banana', price: 50 };
    const orange = { name: 'orange', price: 3 };
    expect(add(banana.price, orange.price)).toBe(53);
  });

  test('TN-23: given a single object price, returns the price', () => {
    const banana = { name: 'banana', price: 50 };
    expect(add(banana.price, 0)).toBe(50);
  });

  test('TN-24: given prices where one object is missing price, returns the sum of present prices', () => {
    const banana = { name: 'banana', price: 50 };
    const salmon = { name: 'salmon' };
    const orange = { name: 'orange', price: 3 };
    const firstSum = add(banana.price, salmon.price);
    expect(add(firstSum, orange.price)).toBe(53);
  });

  test('TN-25: given objects with no price attribute, returns undefined', () => {
    const banana = { name: 'banana' };
    const salmon = { name: 'salmon' };
    expect(add(banana.price, salmon.price)).toBeUndefined();
  });

  test('TN-26: given price * qty values for items, returns them added together', () => {
    const banana = { name: 'banana', price: 5, qty: 10 };
    const salmon = { name: 'salmon', price: 10, qty: 2 };
    const orange = { name: 'orange', price: 5, qty: 20 };
    const subtotal = add(banana.price * banana.qty, salmon.price * salmon.qty);
    expect(add(subtotal, orange.price * orange.qty)).toBe(170);
  });

  test('TN-27: given price * qty values where one quantity is missing, returns expected result', () => {
    const banana = { name: 'banana', price: 5, qty: 10 };
    const salmon = { name: 'salmon', price: 10, qty: 2 };
    const orange = { name: 'orange', price: 5 };
    const subtotal = add(banana.price * banana.qty, salmon.price * salmon.qty);
    expect(add(subtotal, orange.price * orange.qty)).toBe(70);
  });
});