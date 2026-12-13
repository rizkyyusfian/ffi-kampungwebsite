const endpoint =
  (import.meta.env.VITE_CMS_URL || "http://localhost:3000").trim().replace(/\/+$/, "") +
  "/api/v1/content";
const cacheKey = "ffi-public-content:" + endpoint;
const maxAge = 5 * 60 * 1000;

function validContent(content) {
  return (
    content?.schemaVersion === 1 &&
    Array.isArray(content.villages) &&
    Array.isArray(content.stories)
  );
}

export function readCachedContent() {
  try {
    const cached = JSON.parse(localStorage.getItem(cacheKey));
    if (Date.now() - cached?.savedAt < maxAge && validContent(cached.content)) {
      return cached.content;
    }
  } catch {
    // Storage can be unavailable in some browsers.
  }
  return null;
}

export async function loadPublicContent(signal) {
  const response = await fetch(endpoint, { signal, credentials: "omit" });
  if (!response.ok) throw new Error("Content request failed");
  const content = await response.json();
  if (!validContent(content)) throw new Error("Invalid content response");
  try {
    localStorage.setItem(cacheKey, JSON.stringify({ savedAt: Date.now(), content }));
  } catch {
    // The site can still render when storage is full or disabled.
  }
  return content;
}
