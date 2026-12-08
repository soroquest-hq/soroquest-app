import { Bounty, BountyEvent, StatusFilter } from "../types";

const API_BASE = process.env.NEXT_PUBLIC_INDEXER_URL || "http://localhost:8080";

// Generous enough to ride out an indexer cold start on a free-tier host.
const REQUEST_TIMEOUT_MS = 10_000;

function normalizeBounty(raw: any): Bounty {
  return {
    id: BigInt(raw.id),
    owner: raw.owner || "",
    title: raw.title || "",
    description: raw.description || "",
    amount: BigInt(raw.amount || 0),
    token: raw.token || "",
    status: raw.status || "open",
    claimant: raw.claimant || null,
    createdAt: BigInt(raw.created_at || raw.createdAt || 0),
    claimDeadline: BigInt(raw.claim_deadline || raw.claimDeadline || 0),
  };
}

/** Fetches JSON from the indexer, throwing a descriptive error on any failure. */
async function fetchJson(path: string): Promise<any> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  let res: Response;
  try {
    res = await fetch(`${API_BASE}${path}`, { signal: controller.signal });
  } catch (err: any) {
    if (err?.name === "AbortError") {
      throw new Error("The indexer took too long to respond. Please try again.");
    }
    throw new Error("Could not reach the indexer. Please check your connection and try again.");
  } finally {
    clearTimeout(timeoutId);
  }

  if (!res.ok) {
    throw new Error(`Indexer request failed (${res.status} ${res.statusText}).`);
  }

  return res.json();
}

export async function getBounties(
  status?: StatusFilter,
  limit = 50,
  offset = 0,
  owner?: string,
  claimant?: string
): Promise<{ data: Bounty[]; meta: any }> {
  const params = new URLSearchParams();
  if (status) params.append("status", status);
  if (owner) params.append("owner", owner);
  if (claimant) params.append("claimant", claimant);
  params.append("limit", limit.toString());
  params.append("offset", offset.toString());

  const json = await fetchJson(`/api/bounties?${params.toString()}`);
  const rawData = json.data || json.bounties || [];
  const data = rawData.map(normalizeBounty);
  const total = json.meta?.total ?? json.total ?? data.length;
  return { data, meta: { total, limit, offset } };
}

export async function getBounty(id: number): Promise<Bounty> {
  const json = await fetchJson(`/api/bounties/${id}`);
  return normalizeBounty(json.data || json);
}

export async function getBountyEvents(id: number): Promise<BountyEvent[]> {
  const json = await fetchJson(`/api/bounties/${id}/events`);
  return json.data || json.events || [];
}
