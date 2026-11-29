import client from "@/lib/api/client";
import type { Designer, DesignersData } from "@/types/designer";

export const fetchDesigners = async (): Promise<DesignersData> => {
  console.log("[DESIGNERS] Request started");

  try {
    const res = await client.get<DesignersData>("/api/v1/designers");

    console.log("[DESIGNERS] Response status:", res.status);

    return res.data;
  } catch (error) {
    console.error("[DESIGNERS] Request failed:", error);
    throw error;
  }
};
export const searchDesignerSuggestions = async (
  query: string,
): Promise<Designer[]> => {
  const res = await client.get<Designer[]>("/api/v1/designers/suggestions", {
    params: { q: query },
  });

  return res.data;
};
