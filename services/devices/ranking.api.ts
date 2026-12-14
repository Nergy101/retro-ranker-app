import { API_BASE_URL } from "../../utils/constants";

export interface Ranking {
  emuPerformance: string[];
  monitor: string[];
  battery: string[];
  connectivity: string[];
  audio: string[];
  controls: string[];
  cooling: string[];
  sensors: string[];
  all: string[];
}

/**
 * Fetches comparative ranking for the given device IDs from the API.
 * @param deviceIds Sanitized device names (e.g. from device.name.sanitized).
 * @returns Ranking or null on non-2xx or parse error.
 */
export async function getRanking(deviceIds: string[]): Promise<Ranking | null> {
  if (deviceIds.length === 0) return null;
  const url = `${API_BASE_URL}/api/devices/ranking?devices=${encodeURIComponent(
    deviceIds.join(",")
  )}`;
  const res = await fetch(url);
  if (!res.ok) return null;
  try {
    const data = await res.json();
    return data as Ranking;
  } catch {
    return null;
  }
}
