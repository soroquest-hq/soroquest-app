import { Address, nativeToScVal, xdr } from '@stellar/stellar-sdk';

export interface PostBountyArgsInput {
  owner: string;
  title: string;
  description: string;
  /** Raw i128 amount in stroops (7 decimal places) — already converted, never a display string */
  amountStroops: bigint;
  token: string;
  /** 0 = no deadline */
  claimDeadline: bigint;
}

/**
 * Builds the ScVal argument list for the contract's post_bounty function.
 * Pure — no network or wallet access — so it is unit-testable with `node --test`.
 */
export function buildPostBountyArgs(input: PostBountyArgsInput): xdr.ScVal[] {
  const { owner, title, description, amountStroops, token, claimDeadline } = input;
  return [
    Address.fromString(owner).toScVal(),
    xdr.ScVal.scvString(title),
    xdr.ScVal.scvString(description),
    nativeToScVal(amountStroops, { type: 'i128' }),
    Address.fromString(token).toScVal(),
    xdr.ScVal.scvU64(claimDeadline),
  ];
}
