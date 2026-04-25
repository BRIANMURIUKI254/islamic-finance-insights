// localStorage-backed newsletter subscriber list (client-only).

export interface Subscriber {
  email: string;
  plan: string;
  joined: string;
}

const KEY = "ifm_subscribers";

const isBrowser = () => typeof window !== "undefined";

export function getSubscribers(): Subscriber[] {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Subscriber[]) : [];
  } catch {
    return [];
  }
}

export function addSubscriber(email: string, plan: string = "Daily"): boolean {
  if (!isBrowser()) return false;
  const list = getSubscribers();
  const normalized = email.trim().toLowerCase();
  if (!normalized || list.some((s) => s.email === normalized)) return false;
  list.push({ email: normalized, plan, joined: new Date().toISOString().slice(0, 10) });
  window.localStorage.setItem(KEY, JSON.stringify(list));
  window.dispatchEvent(new Event("ifm-subscribers-changed"));
  return true;
}

export function removeSubscriber(email: string) {
  if (!isBrowser()) return;
  const list = getSubscribers().filter((s) => s.email !== email);
  window.localStorage.setItem(KEY, JSON.stringify(list));
  window.dispatchEvent(new Event("ifm-subscribers-changed"));
}

export function isSubscribed(email: string): boolean {
  return getSubscribers().some((s) => s.email === email.trim().toLowerCase());
}
