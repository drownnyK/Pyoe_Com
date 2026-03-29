/** Stable per-browser id for hackathon demos (pair with PostVote). */
export function getAnonymousId(): string {
  if (typeof window === "undefined") return "";
  const key = "pyoecom_anon_id";
  let id = localStorage.getItem(key);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(key, id);
  }
  return id;
}
