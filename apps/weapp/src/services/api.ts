import type {
  CategoryResponse,
  LedgerResponse,
  SummaryResponse
} from "@/types";
import { mockCategories, mockLedger, mockSummary } from "@/utils/mock";
import { request } from "@/utils/request";

function shouldUseMock(error: unknown) {
  console.error(error);
  return true;
}

export async function fetchSummary(userId?: string) {
  if (!userId) {
    return mockSummary;
  }

  try {
    return await request<SummaryResponse>({
      url: `/api/stats/summary?userId=${userId}`
    });
  } catch (error) {
    if (shouldUseMock(error)) {
      return mockSummary;
    }

    throw error;
  }
}

export async function fetchLedgerEntries(userId?: string, month?: string) {
  if (!userId) {
    return mockLedger;
  }

  const queryMonth = month || mockLedger.month;

  try {
    return await request<LedgerResponse>({
      url: `/api/ledger/entries?userId=${userId}&month=${queryMonth}`
    });
  } catch (error) {
    if (shouldUseMock(error)) {
      return {
        ...mockLedger,
        month: queryMonth
      };
    }

    throw error;
  }
}

export async function fetchCategories(
  userId?: string,
  type: "income" | "expense" = "expense"
) {
  if (!userId) {
    return {
      system: mockCategories.system.filter((item) => item.type === type),
      custom: mockCategories.custom.filter((item) => item.type === type)
    } satisfies CategoryResponse;
  }

  try {
    return await request<CategoryResponse>({
      url: `/api/categories?userId=${userId}&type=${type}`
    });
  } catch (error) {
    if (shouldUseMock(error)) {
      return {
        system: mockCategories.system.filter((item) => item.type === type),
        custom: mockCategories.custom.filter((item) => item.type === type)
      };
    }

    throw error;
  }
}

export async function createCategory(payload: {
  userId?: string;
  name: string;
  type: "income" | "expense";
  color?: string;
  icon?: string;
}) {
  if (!payload.userId) {
    return {
      id: `mock-${Date.now()}`,
      ...payload,
      source: "custom"
    };
  }

  return request({
    url: "/api/categories",
    method: "POST",
    data: payload
  });
}

export async function createLedgerEntry(payload: {
  userId?: string;
  type: "income" | "expense";
  amount: number;
  category: string;
  note: string;
  occurredAt: string;
  memberName?: string;
  ledgerName?: string;
}) {
  if (!payload.userId) {
    return {
      id: `mock-entry-${Date.now()}`,
      message: "created"
    };
  }

  return request({
    url: "/api/ledger/entries",
    method: "POST",
    data: payload
  });
}
