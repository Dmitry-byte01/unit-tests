import healthStatus from '../src/health.js';

test('should return healthy when health > 50', () => {
  expect(healthStatus({ name: 'Маг', health: 90 })).toBe('healthy');
});

test('should return wounded when health between 15 and 50', () => {
  expect(healthStatus({ name: 'Маг', health: 30 })).toBe('wounded');
  expect(healthStatus({ name: 'Маг', health: 50 })).toBe('wounded');
});

test('should return critical when health < 15', () => {
  expect(healthStatus({ name: 'Маг', health: 10 })).toBe('critical');
  expect(healthStatus({ name: 'Маг', health: 14 })).toBe('critical');
  expect(healthStatus({ name: 'Маг', health: 0 })).toBe('critical');
});
