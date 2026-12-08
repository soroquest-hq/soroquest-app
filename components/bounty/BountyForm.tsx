'use client';
import React, { useState } from 'react';
import type { PostBountyParams } from '@/types';
import { toContractAmount } from '@/lib/usdc';

interface Props {
  onSubmit: (params: PostBountyParams) => Promise<void>;
  loading: boolean;
}

export default function BountyForm({ onSubmit, loading }: Props) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [amountError, setAmountError] = useState<string | null>(null);
  // TODO: add claim deadline field

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    let amountStroops: bigint;
    try {
      amountStroops = toContractAmount(amount);
    } catch {
      setAmountError('Enter a valid amount, e.g. 50.00');
      return;
    }
    if (amountStroops <= 0n) {
      setAmountError('Amount must be greater than 0');
      return;
    }
    setAmountError(null);

    const params: PostBountyParams = {
      title,
      description,
      amount: amountStroops,
    };
    await onSubmit(params);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-lg mx-auto p-6 space-y-4">
      <div>
        <label className="block text-sm font-medium">Title</label>
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          className="mt-1 w-full border rounded px-3 py-2"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium">Description</label>
        <textarea
          value={description}
          onChange={e => setDescription(e.target.value)}
          className="mt-1 w-full border rounded px-3 py-2"
          rows={4}
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium">USDC Amount</label>
        <input
          type="number"
          step="0.01"
          value={amount}
          onChange={e => setAmount(e.target.value)}
          className="mt-1 w-full border rounded px-3 py-2"
          placeholder="e.g. 50.00"
          required
        />
        {amountError && (
          <p className="mt-1 text-sm text-red-600">{amountError}</p>
        )}
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full py-2 bg-blue-600 text-white rounded disabled:opacity-50"
      >
        {loading ? 'Submitting…' : 'Post Bounty'}
      </button>
    </form>
  );
}
