import localforage from "localforage";

const DB_NAME = "humanity_os_v1";
localforage.config({ name: DB_NAME, storeName: "data" });

const channel = typeof window !== "undefined" && "BroadcastChannel" in window ? new BroadcastChannel("humanity_sync") : null;

export async function saveDoc(doc) {
  const id = doc._id || `${doc.type}_${Date.now()}_${Math.random().toString(36).slice(2,8)}`;
  const record = { ...doc, _id: id, timestamp: Date.now() };
  await localforage.setItem(id, record);
  if (channel) channel.postMessage({ action: "saved", doc: record });
  return record;
}

export async function getAllDocs() {
  const items = [];
  await localforage.iterate((value) => {
    items.push(value);
  });
  items.sort((a,b) => b.timestamp - a.timestamp);
  return items;
}

export function onSync(callback) {
  if (!channel) return () => {};
  const handler = (ev) => {
    if (ev?.data?.action) callback(ev.data);
  };
  channel.addEventListener("message", handler);
  return () => channel.removeEventListener("message", handler);
}

export async function clearAll() {
  await localforage.clear();
  if (channel) channel.postMessage({ action: "cleared" });
}
