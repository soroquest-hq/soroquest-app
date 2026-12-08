import React from 'react';
import type { Bounty } from '@/types';
import BountyCard from './BountyCard';
import ErrorMessage from '@/components/ui/ErrorMessage';
import EmptyState from '@/components/ui/EmptyState';

interface Props {
  bounties: Bounty[];
  loading: boolean;
  error: string | null;
  onRetry?: () => void;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyActionText?: string;
  emptyActionHref?: string;
}

export default function BountyList({
  bounties,
  loading,
  error,
  onRetry,
  emptyTitle,
  emptyDescription,
  emptyActionText,
  emptyActionHref,
}: Props) {
  if (loading) return <p>Loading bounties…</p>;

  if (error) {
    return (
      <div className="space-y-4">
        <ErrorMessage message={error} />
        {onRetry && (
          <button
            onClick={onRetry}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Retry
          </button>
        )}
      </div>
    );
  }

  if (bounties.length === 0) {
    return (
      <EmptyState
        title={emptyTitle}
        description={emptyDescription}
        actionText={emptyActionText}
        actionHref={emptyActionHref}
      />
    );
  }

  return (
    <div className="grid gap-4">
      {bounties.map(b => <BountyCard key={String(b.id)} bounty={b} />)}
    </div>
  );
}
