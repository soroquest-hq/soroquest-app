'use client';
import React from 'react';
import { useRouter } from 'next/navigation';

/** Re-runs the current server component so a failed fetch gets a fresh attempt. */
export default function RetryButton() {
  const router = useRouter();
  return (
    <button
      onClick={() => router.refresh()}
      className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
    >
      Retry
    </button>
  );
}
