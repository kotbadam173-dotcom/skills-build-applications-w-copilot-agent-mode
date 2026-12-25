const rawBaseUrl =
  import.meta.env.VITE_API_URL ||
  import.meta.env.VITE_API_BASE_URL ||
  "";

const API_BASE_URL = rawBaseUrl.replace(/\/+$/, "");

function buildUrl(path: string): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return API_BASE_URL ? `${API_BASE_URL}${normalizedPath}` : normalizedPath;
}

export async function getJson<T>(path: string, init?: RequestInit): Promise<T> {
  const url = buildUrl(path);
  const response = init ? await fetch(url, init) : await fetch(url);
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error((body as { message?: string }).message || "Unavailable");
  }
  return response.json() as Promise<T>;
}

export const fetchActivities = () =>
  getJson<any>("/api/activities").then((d) => d.activities ?? []);

export const fetchTeams = () =>
  getJson<any>("/api/teams").then((d) => d.teams ?? []);

export const fetchLeaderboard = () =>
  getJson<any>("/api/leaderboard").then((d) => d.leaderboard ?? []);

export const fetchWorkouts = (email = "mona@example.com") =>
  getJson<any>("/api/workouts/suggestions/" + encodeURIComponent(email)).then(
    (d) => d.suggestions ?? []
  );
