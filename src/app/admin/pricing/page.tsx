"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Loader2, Save, Tag, TrendingDown, Star, Check, X, Plus, Trash2, Percent } from "lucide-react";

interface Pkg {
  _id: string;
  collectionId: string;
  collectionLabel: string;
  collectionShort: string;
  collectionFooter: string;
  collectionOrder: number;
  name: string;
  persona: string;
  originalPrice: string;
  price: string;
  offerTag: string;
  note: string;
  recommended: boolean;
  includes: string[];
  order: number;
  active: boolean;
}

export default function PricingAdmin() {
  const [packages, setPackages] = useState<Pkg[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState<Set<string>>(new Set());
  const [savedFlash, setSavedFlash] = useState(false);
  const [bulkPct, setBulkPct] = useState("");

  const fetchAll = useCallback(async () => {
    const res = await fetch("/api/admin/pricing");
    const data = await res.json();
    setPackages(data);
    setLoading(false);
    setDirty(new Set());
  }, []);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  const update = (id: string, field: keyof Pkg, value: unknown) => {
    setPackages((prev) =>
      prev.map((p) => (p._id === id ? { ...p, [field]: value } : p))
    );
    setDirty((d) => new Set(d).add(id));
  };

  const updateInclude = (id: string, idx: number, val: string) => {
    setPackages((prev) =>
      prev.map((p) => {
        if (p._id !== id) return p;
        const arr = [...p.includes];
        arr[idx] = val;
        return { ...p, includes: arr };
      })
    );
    setDirty((d) => new Set(d).add(id));
  };

  const addInclude = (id: string) => {
    setPackages((prev) =>
      prev.map((p) => (p._id === id ? { ...p, includes: [...p.includes, ""] } : p))
    );
    setDirty((d) => new Set(d).add(id));
  };

  const removeInclude = (id: string, idx: number) => {
    setPackages((prev) =>
      prev.map((p) => {
        if (p._id !== id) return p;
        return { ...p, includes: p.includes.filter((_, i) => i !== idx) };
      })
    );
    setDirty((d) => new Set(d).add(id));
  };

  const saveAll = async () => {
    if (dirty.size === 0) return;
    setSaving(true);
    const updates = packages.filter((p) => dirty.has(p._id));
    await fetch("/api/admin/pricing", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ updates }),
    });
    setSaving(false);
    setDirty(new Set());
    setSavedFlash(true);
    setTimeout(() => setSavedFlash(false), 2000);
  };

  const applyBulkDiscount = () => {
    const pct = parseFloat(bulkPct);
    if (!pct || pct < 0 || pct > 90) return alert("Enter a percent between 1 and 90");
    const updated = packages.map((p) => {
      const original = parseFloat(p.originalPrice.replace(/,/g, "")) || 0;
      if (original === 0) return p;
      const newPrice = Math.round(original * (1 - pct / 100));
      return {
        ...p,
        price: newPrice.toLocaleString(),
        offerTag: `${pct}% OFF`,
      };
    });
    setPackages(updated);
    setDirty(new Set(updated.map((u) => u._id)));
    setBulkPct("");
  };

  const clearAllOffers = () => {
    const updated = packages.map((p) => ({
      ...p,
      price: p.originalPrice,
      offerTag: "",
    }));
    setPackages(updated);
    setDirty(new Set(updated.map((u) => u._id)));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-6 h-6 animate-spin text-[#d4a853]" />
      </div>
    );
  }

  // Group by collection
  const grouped = new Map<string, Pkg[]>();
  for (const p of packages) {
    if (!grouped.has(p.collectionId)) grouped.set(p.collectionId, []);
    grouped.get(p.collectionId)!.push(p);
  }
  const sortedCollections = Array.from(grouped.entries()).sort((a, b) => {
    return (a[1][0]?.collectionOrder || 0) - (b[1][0]?.collectionOrder || 0);
  });

  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto pb-32">
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Pricing Management</h1>
          <p className="text-sm text-white/40 mt-1">Edit prices, add offers, toggle recommended tier</p>
        </div>
        {dirty.size > 0 && (
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-yellow-500/15 text-yellow-400 border border-yellow-500/25">
            {dirty.size} unsaved {dirty.size === 1 ? "change" : "changes"}
          </span>
        )}
      </div>

      {/* Bulk Discount */}
      <div className="rounded-xl p-4 mb-6 border border-[#d4a853]/15" style={{ background: "rgba(212,168,83,0.03)" }}>
        <div className="flex items-center gap-3 mb-2">
          <Percent className="w-4 h-4 text-[#d4a853]" />
          <h3 className="text-sm font-semibold">Bulk Discount</h3>
        </div>
        <p className="text-xs text-white/40 mb-3">Apply an offer across all packages at once.</p>
        <div className="flex items-center gap-2 flex-wrap">
          <div className="relative">
            <input
              type="number"
              value={bulkPct}
              onChange={(e) => setBulkPct(e.target.value)}
              placeholder="e.g. 30"
              min="1"
              max="90"
              className="w-28 px-3 py-2 pr-7 rounded-lg bg-white/[0.03] border border-white/[0.08] text-sm focus:outline-none focus:border-[#d4a853]/40"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 text-xs">%</span>
          </div>
          <button
            onClick={applyBulkDiscount}
            disabled={!bulkPct}
            className="px-4 py-2 rounded-lg bg-[#d4a853] text-black text-xs font-semibold hover:bg-[#e0b965] transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Apply to All
          </button>
          <button
            onClick={clearAllOffers}
            className="px-4 py-2 rounded-lg border border-white/[0.08] text-white/60 text-xs font-medium hover:bg-white/[0.03] transition-colors cursor-pointer"
          >
            Clear All Offers
          </button>
        </div>
      </div>

      {/* Packages by collection */}
      <div className="space-y-8">
        {sortedCollections.map(([colId, pkgs]) => (
          <section key={colId}>
            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-white/[0.06]">
              <h2 className="text-lg font-semibold">{pkgs[0].collectionLabel}</h2>
              <span className="text-xs text-white/25">· {pkgs.length} tiers</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {pkgs.sort((a, b) => a.order - b.order).map((p) => (
                <div
                  key={p._id}
                  className={`rounded-xl p-4 border transition-colors ${
                    dirty.has(p._id)
                      ? "border-yellow-500/25 bg-yellow-500/[0.02]"
                      : p.recommended
                      ? "border-[#d4a853]/20"
                      : "border-white/[0.06]"
                  }`}
                  style={{ background: dirty.has(p._id) ? undefined : "rgba(255,255,255,0.015)" }}
                >
                  {/* Name + recommended toggle */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <input
                      type="text"
                      value={p.name}
                      onChange={(e) => update(p._id, "name", e.target.value)}
                      className="flex-1 px-2 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.06] text-sm font-semibold text-white focus:outline-none focus:border-[#d4a853]/40"
                    />
                    <button
                      onClick={() => update(p._id, "recommended", !p.recommended)}
                      className={`p-1.5 rounded-lg transition-colors ${
                        p.recommended ? "bg-[#d4a853]/15 text-[#d4a853]" : "text-white/20 hover:text-white/50"
                      }`}
                      title="Mark as recommended"
                    >
                      <Star className={`w-4 h-4 ${p.recommended ? "fill-[#d4a853]" : ""}`} />
                    </button>
                  </div>

                  {/* Persona */}
                  <input
                    type="text"
                    value={p.persona}
                    onChange={(e) => update(p._id, "persona", e.target.value)}
                    placeholder="Who is this for?"
                    className="w-full px-2 py-1.5 mb-3 rounded-lg bg-white/[0.03] border border-white/[0.06] text-xs text-white/60 placeholder:text-white/15 focus:outline-none focus:border-[#d4a853]/40"
                  />

                  {/* Pricing */}
                  <div className="space-y-2 mb-3">
                    <div>
                      <label className="text-[10px] uppercase tracking-wider text-white/30 block mb-1">Original (MRP)</label>
                      <input
                        type="text"
                        value={p.originalPrice}
                        onChange={(e) => update(p._id, "originalPrice", e.target.value)}
                        placeholder="7,500"
                        className="w-full px-2 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.06] text-sm text-white/80 focus:outline-none focus:border-[#d4a853]/40 font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-wider text-[#d4a853]/70 block mb-1 flex items-center gap-1">
                        <TrendingDown className="w-3 h-3" /> Current Price (shown)
                      </label>
                      <input
                        type="text"
                        value={p.price}
                        onChange={(e) => update(p._id, "price", e.target.value)}
                        placeholder="4,500"
                        className="w-full px-2 py-1.5 rounded-lg bg-[#d4a853]/[0.05] border border-[#d4a853]/20 text-sm text-[#d4a853] focus:outline-none focus:border-[#d4a853]/50 font-mono font-semibold"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-wider text-white/30 block mb-1 flex items-center gap-1">
                        <Tag className="w-3 h-3" /> Offer Tag (optional)
                      </label>
                      <input
                        type="text"
                        value={p.offerTag}
                        onChange={(e) => update(p._id, "offerTag", e.target.value)}
                        placeholder="40% OFF LAUNCH"
                        className="w-full px-2 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.06] text-xs text-white/80 placeholder:text-white/15 focus:outline-none focus:border-[#d4a853]/40"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-wider text-white/30 block mb-1">Note</label>
                      <input
                        type="text"
                        value={p.note}
                        onChange={(e) => update(p._id, "note", e.target.value)}
                        placeholder="up to 6 pages"
                        className="w-full px-2 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.06] text-xs text-white/60 placeholder:text-white/15 focus:outline-none focus:border-[#d4a853]/40"
                      />
                    </div>
                  </div>

                  {/* Includes */}
                  <div>
                    <label className="text-[10px] uppercase tracking-wider text-white/30 block mb-1.5">Features</label>
                    <div className="space-y-1">
                      {p.includes.map((inc, i) => (
                        <div key={i} className="flex items-center gap-1">
                          <Check className="w-3 h-3 text-[#d4a853]/50 flex-shrink-0" />
                          <input
                            type="text"
                            value={inc}
                            onChange={(e) => updateInclude(p._id, i, e.target.value)}
                            className="flex-1 px-2 py-1 rounded bg-white/[0.02] border border-white/[0.04] text-xs text-white/60 focus:outline-none focus:border-[#d4a853]/30"
                          />
                          <button
                            onClick={() => removeInclude(p._id, i)}
                            className="p-1 text-white/20 hover:text-red-400 transition-colors"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                      <button
                        onClick={() => addInclude(p._id)}
                        className="flex items-center gap-1 px-2 py-1 mt-1 text-[10px] text-white/30 hover:text-[#d4a853] transition-colors"
                      >
                        <Plus className="w-3 h-3" /> Add feature
                      </button>
                    </div>
                  </div>

                  {/* Active toggle */}
                  <label className="flex items-center gap-2 mt-3 pt-3 border-t border-white/[0.05] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={p.active}
                      onChange={(e) => update(p._id, "active", e.target.checked)}
                      className="accent-[#d4a853] cursor-pointer"
                    />
                    <span className="text-[11px] text-white/50">Show on /menu</span>
                  </label>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Sticky save bar */}
      <AnimatePresence>
        {(dirty.size > 0 || savedFlash) && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            className="fixed bottom-0 left-0 md:left-64 right-0 p-4 backdrop-blur-xl border-t border-white/[0.08] z-40"
            style={{ background: "rgba(10,10,10,0.9)" }}
          >
            <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
              <span className="text-xs text-white/50">
                {savedFlash ? (
                  <span className="text-emerald-400 flex items-center gap-1.5"><Check className="w-3.5 h-3.5" /> Saved successfully</span>
                ) : (
                  `${dirty.size} ${dirty.size === 1 ? "package" : "packages"} modified`
                )}
              </span>
              {dirty.size > 0 && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => fetchAll()}
                    className="px-4 py-2 rounded-lg border border-white/[0.08] text-white/60 text-xs font-medium hover:bg-white/[0.03]"
                  >
                    Discard
                  </button>
                  <button
                    onClick={saveAll}
                    disabled={saving}
                    className="px-5 py-2 rounded-lg bg-[#d4a853] text-black text-xs font-semibold hover:bg-[#e0b965] transition-colors cursor-pointer disabled:opacity-50 flex items-center gap-1.5"
                  >
                    {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                    Save Changes
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
