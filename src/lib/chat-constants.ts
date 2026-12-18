export const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/quefundalequeda-chat";

export const OPEN_CHAT_EVENT = "qflq-open-chat";
export const SELECT_DEVICE_EVENT = "qflq-select-device";

export function openChat(initialPrompt?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(OPEN_CHAT_EVENT, {
      detail: { prompt: initialPrompt || "" },
    })
  );
}

export function selectDeviceInFinder(brand: string, query?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(SELECT_DEVICE_EVENT, {
      detail: { brand, query: query || "" },
    })
  );
  const el = document.getElementById("buscador");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
