"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { productById } from "@/lib/products";

export type OrderLine = { productId: string; size: number; qty: number };

type Toast = { id: number; text: string } | null;

type OrderContextValue = {
  lines: OrderLine[];
  add: (productId: string, size: number, qty?: number) => void;
  setQty: (productId: string, size: number, qty: number) => void;
  remove: (productId: string, size: number) => void;
  clear: () => void;
  totalBags: number;
  totalKg: number;
  toast: Toast;
};

const OrderContext = createContext<OrderContextValue | null>(null);

const STORAGE_KEY = "thuruli-order";

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<OrderLine[]>([]);
  const [toast, setToast] = useState<Toast>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setLines(JSON.parse(saved));
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {}
  }, [lines]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const add = useCallback((productId: string, size: number, qty = 1) => {
    setLines((prev) => {
      const found = prev.find((l) => l.productId === productId && l.size === size);
      if (found) {
        return prev.map((l) => (l === found ? { ...l, qty: l.qty + qty } : l));
      }
      return [...prev, { productId, size, qty }];
    });
    const p = productById(productId);
    setToast({ id: Date.now(), text: `${qty} x ${p?.name ?? "Flour"} ${size} kg added to your order` });
  }, []);

  const setQty = useCallback((productId: string, size: number, qty: number) => {
    setLines((prev) =>
      qty <= 0
        ? prev.filter((l) => !(l.productId === productId && l.size === size))
        : prev.map((l) => (l.productId === productId && l.size === size ? { ...l, qty } : l)),
    );
  }, []);

  const remove = useCallback((productId: string, size: number) => {
    setLines((prev) => prev.filter((l) => !(l.productId === productId && l.size === size)));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo(() => {
    const totalBags = lines.reduce((s, l) => s + l.qty, 0);
    const totalKg = lines.reduce((s, l) => s + l.qty * l.size, 0);
    return { lines, add, setQty, remove, clear, totalBags, totalKg, toast };
  }, [lines, add, setQty, remove, clear, toast]);

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

export function useOrder() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error("useOrder must be used inside OrderProvider");
  return ctx;
}
