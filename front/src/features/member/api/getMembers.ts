import { getJson } from "@/lib/apiClient";
import type { Member } from "../types";

export function getMembers(accessToken: string) {
  return getJson<readonly Member[]>("/members", accessToken);
}
