import { test, describe } from 'node:test';
import assert from 'node:assert';
import { scValToNative } from '@stellar/stellar-sdk';
import { buildPostBountyArgs } from './postBountyArgs.ts';
import { toContractAmount } from './usdc.ts';

const OWNER = 'GCAKOSMV6CHTWI2NDDVD3XZCVU4KKCRJMBRLVYSDSK524VQ3Q3ZUMCVZ';
const TOKEN = 'CBIELTK6YBZJU5UP2WWQEUCYKLPU6AUNZ2BQ4WWFEIE3USCIHMXQDAMA';

describe('buildPostBountyArgs', () => {
  test('encodes a "50" USDC input as an i128 that decodes back to 500000000n stroops', () => {
    const amountStroops = toContractAmount('50');
    const args = buildPostBountyArgs({
      owner: OWNER,
      title: 'Test bounty',
      description: 'Test description',
      amountStroops,
      token: TOKEN,
      claimDeadline: 0n,
    });

    assert.strictEqual(scValToNative(args[3]), 500000000n);
  });

  test('round-trips a fractional amount', () => {
    const amountStroops = toContractAmount('1.55');
    const args = buildPostBountyArgs({
      owner: OWNER,
      title: 'Test bounty',
      description: 'Test description',
      amountStroops,
      token: TOKEN,
      claimDeadline: 0n,
    });

    assert.strictEqual(scValToNative(args[3]), 15_500_000n);
  });
});
