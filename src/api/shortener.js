// LocalStorage-based mock API
const LS_KEYS = {
  LINKS: "urlshort_links_v1",
  MAP: "urlshort_map_v1",
};

const readJSON = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};
const writeJSON = (key, val) => localStorage.setItem(key, JSON.stringify(val));

const randomCode = (len = 6) => {
  const alphabet = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let out = "";
  crypto.getRandomValues(new Uint8Array(len)).forEach(
    (n) => (out += alphabet[n % alphabet.length])
  );
  return out;
};

export const shortenerAPI = {
  create: async ({ longUrl, customCode }) => {
    const links = readJSON(LS_KEYS.LINKS, []);
    const map = readJSON(LS_KEYS.MAP, {});
    const code = customCode?.trim() || randomCode(7);
    if (map[code]) throw new Error("Alias already taken.");

    const item = { code, longUrl, createdAt: Date.now(), clicks: 0 };
    links.unshift(item);
    map[code] = longUrl;
    writeJSON(LS_KEYS.LINKS, links);
    writeJSON(LS_KEYS.MAP, map);
    return item;
  },
  list: async () => readJSON(LS_KEYS.LINKS, []),
  delete: async (code) => {
    const links = readJSON(LS_KEYS.LINKS, []);
    const map = readJSON(LS_KEYS.MAP, {});
    const filtered = links.filter((x) => x.code !== code);
    delete map[code];
    writeJSON(LS_KEYS.LINKS, filtered);
    writeJSON(LS_KEYS.MAP, map);
    return true;
  },
  resolve: async (code) => {
    const map = readJSON(LS_KEYS.MAP, {});
    return map[code] || null;
  },
  registerClick: async (code) => {
    const links = readJSON(LS_KEYS.LINKS, []);
    const idx = links.findIndex((x) => x.code === code);
    if (idx !== -1) {
      links[idx].clicks += 1;
      writeJSON(LS_KEYS.LINKS, links);
    }
  },
};
