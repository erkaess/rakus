import { calculate, number } from "./calculations.js";

export const KEY = "rakus:v1";

export const uid = () =>
  globalThis.crypto?.randomUUID?.() ??
  Date.now().toString(36) + Math.random().toString(36).slice(2);

export const seed = () => ({
  version: 1,
  materials: [],
  products: [],
  simulation: {
    productId: "",
    discount: 0,
    fee: 0,
    volume: 0,
  },
});

export function validate(s) {
  if (
    !s ||
    s.version !== 1 ||
    !Array.isArray(s.materials) ||
    !Array.isArray(s.products) ||
    !s.simulation
  ) {
    throw new Error("Format backup tidak valid.");
  }

  if (s.materials.length > 10000 || s.products.length > 10000) {
    throw new Error("Data terlalu besar.");
  }

  const str = (v) =>
    typeof v === "string" && v.trim().length > 0 && v.length <= 250;

  const unique = (arr) => new Set(arr.map((x) => x.id)).size === arr.length;

  const material = (m) => {
    if (
      !m ||
      !str(m.id) ||
      !str(m.name) ||
      !str(m.unit) ||
      typeof m.supplier !== "string" ||
      m.supplier.length > 250
    ) {
      throw new Error("Data bahan tidak valid.");
    }

    number(m.price, "Harga beli");
    number(m.pack, "Isi kemasan", 0.000001);
  };

  for (const m of s.materials) {
    material(m);
  }

  for (const p of s.products) {
    if (
      !p ||
      !str(p.id) ||
      !str(p.name) ||
      !Array.isArray(p.items) ||
      p.items.length === 0 ||
      p.items.length > 1000 ||
      !unique(p.items)
    ) {
      throw new Error("Data produk tidak valid.");
    }

    p.items.forEach((i) => {
      material(i);
      number(i.usage, "Pemakaian");
    });

    calculate(p);
  }

  if (!unique(s.materials) || !unique(s.products)) {
    throw new Error("ID duplikat.");
  }

  const sim = s.simulation;

  if (
    typeof sim.productId !== "string" ||
    number(sim.discount, "Diskon") > 100 ||
    number(sim.fee, "Biaya platform") > 100
  ) {
    throw new Error("Simulasi tidak valid.");
  }

  number(sim.volume, "Volume", 0, true);

  return structuredClone(s);
}

export function createStore(storage, onStatus = () => {}) {
  let state = seed();
  let writable = true;

  try {
    const raw = storage.getItem(KEY);

    if (raw !== null) {
      state = validate(JSON.parse(raw));
    } else {
      storage.setItem(KEY, JSON.stringify(state));
    }
  } catch {
    writable = false;

    onStatus(
      false,
      "Penyimpanan lokal tidak tersedia. Ekspor backup sebelum menutup halaman.",
    );
  }

  return {
    get: () => structuredClone(state),

    save(next, { restore = false } = {}) {
      const checked = validate(next);

      if (restore) {
        writable = true;
      }

      state = checked;

      if (!writable) {
        return false;
      }

      try {
        storage.setItem(KEY, JSON.stringify(state));
        onStatus(true, "");

        return true;
      } catch {
        writable = false;

        onStatus(
          false,
          "Penyimpanan lokal gagal. Perubahan hanya tersedia dalam sesi ini.",
        );

        return false;
      }
    },
  };
}
