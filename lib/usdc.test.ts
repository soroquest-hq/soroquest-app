import { test, describe } from 'node:test';
import assert from 'node:assert';
import { toDisplayAmount, toContractAmount, formatUSDC } from './usdc.ts';

describe('USDC formatting utilities', () => {
  test('toDisplayAmount formats whole numbers to 2 decimal places', () => {
    assert.strictEqual(toDisplayAmount(10_000_000n), '1.00');
  });

  test('toDisplayAmount formats decimals correctly', () => {
    assert.strictEqual(toDisplayAmount(15_500_000n), '1.55');
  });

  test('toDisplayAmount handles fractional stroops', () => {
    assert.strictEqual(toDisplayAmount(100n), '0.00001');
  });

  test('toContractAmount converts display strings to stroops', () => {
    assert.strictEqual(toContractAmount('1.00'), 10_000_000n);
    assert.strictEqual(toContractAmount('1.55'), 15_500_000n);
    assert.strictEqual(toContractAmount('0.00001'), 100n);
  });

  test('formatUSDC appends the USDC unit', () => {
    assert.strictEqual(formatUSDC(10_000_000n), '1.00 USDC');
    assert.strictEqual(formatUSDC(15_500_000n), '1.55 USDC');
  });

  test('toContractAmount throws on empty input', () => {
    assert.throws(() => toContractAmount(''));
  });

  test('toContractAmount throws on negative input', () => {
    assert.throws(() => toContractAmount('-5'));
    assert.throws(() => toContractAmount('-5.5'));
  });

  test('toContractAmount throws on non-numeric input', () => {
    assert.throws(() => toContractAmount('abc'));
    assert.throws(() => toContractAmount('12abc'));
  });

  test('toContractAmount throws on more than one decimal point', () => {
    assert.throws(() => toContractAmount('1.2.3'));
  });

  test('toContractAmount throws on more than 7 decimal places', () => {
    assert.throws(() => toContractAmount('1.12345678'));
  });
});
