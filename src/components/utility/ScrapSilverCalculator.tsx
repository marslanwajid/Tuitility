'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';

const TROY_OUNCE_GRAMS = 31.1035;

const UNITS: { id: string; name: string; grams: number }[] = [
  { id: 'g', name: 'Grams (g)', grams: 1 },
  { id: 'kg', name: 'Kilograms (kg)', grams: 1000 },
  { id: 'ozt', name: 'Troy Ounces (oz t)', grams: 31.1035 },
  { id: 'dwt', name: 'Pennyweight (dwt)', grams: 1.55517 },
  { id: 'tola', name: 'Tola', grams: 11.6638 },
  { id: 'oz', name: 'Ounces (oz)', grams: 28.349523125 },
];

const PURITIES: { id: string; name: string; value: number }[] = [
  { id: '999', name: 'Fine Silver .999', value: 0.999 },
  { id: '958', name: 'Britannia .958', value: 0.958 },
  { id: '950', name: '.950', value: 0.95 },
  { id: '925', name: 'Sterling .925', value: 0.925 },
  { id: '900', name: 'Coin Silver .900', value: 0.9 },
  { id: '835', name: '.835', value: 0.835 },
  { id: '830', name: '.830', value: 0.83 },
  { id: '800', name: '.800', value: 0.8 },
  { id: '500', name: '.500', value: 0.5 },
  { id: '400', name: '.400', value: 0.4 },
  { id: '350', name: 'War Nickel .350', value: 0.35 },
  { id: 'custom', name: 'Custom %', value: 0 },
];

interface Item {
  id: number;
  label: string;
  weight: string;
  unit: string;
  purity: string;
  customPurity: string;
}

function parseNum(value: string): number {
  if (!value) return NaN;
  const cleaned = value.trim().replace(/\s/g, '').replace(',', '.');
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : NaN;
}

function money(n: number, currency: string): string {
  return n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' ' + currency;
}

let nextId = 2;

export default function ScrapSilverCalculator() {
  const [items, setItems] = useState<Item[]>([
    { id: 1, label: 'Item 1', weight: '', unit: 'g', purity: '925', customPurity: '' },
  ]);
  const [spot, setSpot] = useState('');
  const [spotUnit, setSpotUnit] = useState<'ozt' | 'g'>('ozt');
  const [payoutLow, setPayoutLow] = useState('80');
  const [payoutHigh, setPayoutHigh] = useState('95');
  const [currency, setCurrency] = useState('USD');
  const [exchangeRate, setExchangeRate] = useState('1');

  const updateItem = (id: number, patch: Partial<Item>) => {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  };

  const addItem = () => {
    setItems((prev) => [...prev, { id: nextId++, label: 'Item ' + (prev.length + 1), weight: '', unit: 'g', purity: '925', customPurity: '' }]);
  };

  const removeItem = (id: number) => {
    setItems((prev) => (prev.length > 1 ? prev.filter((item) => item.id !== id) : prev));
  };

  const reset = () => {
    setItems([{ id: 1, label: 'Item 1', weight: '', unit: 'g', purity: '925', customPurity: '' }]);
    setSpot('');
    setSpotUnit('ozt');
    setPayoutLow('80');
    setPayoutHigh('95');
    setCurrency('USD');
    setExchangeRate('1');
  };

  const result = useMemo(() => {
    const spotValue = parseNum(spot);
    const rate = currency === 'USD' ? 1 : parseNum(exchangeRate);
    const low = parseNum(payoutLow);
    const high = parseNum(payoutHigh);
    const rows = items.map((item) => {
      const weight = parseNum(item.weight);
      const unit = UNITS.find((u) => u.id === item.unit) || UNITS[0];
      const purity = item.purity === 'custom' ? parseNum(item.customPurity) / 100 : (PURITIES.find((p) => p.id === item.purity)?.value ?? 0);
      const validWeight = Number.isFinite(weight) && weight > 0;
      const validPurity = Number.isFinite(purity) && purity >= 0 && purity <= 1;
      const grams = validWeight ? weight * unit.grams : 0;
      const pureGrams = validWeight && validPurity ? grams * purity : 0;
      return { item, grams, purity, pureGrams, valid: validWeight && validPurity, invalidPurity: !validPurity };
    });
    const totalGrams = rows.reduce((s, r) => s + r.grams, 0);
    const pureGrams = rows.reduce((s, r) => s + r.pureGrams, 0);
    const pureOzt = pureGrams / TROY_OUNCE_GRAMS;
    const hasSpot = Number.isFinite(spotValue) && spotValue > 0;
    const spotPerOztUsd = hasSpot ? (spotUnit === 'g' ? spotValue * TROY_OUNCE_GRAMS : spotValue) : 0;
    const validRate = Number.isFinite(rate) && rate > 0 ? rate : 1;
    const meltUsd = pureOzt * spotPerOztUsd;
    const melt = meltUsd * validRate;
    const lowPct = Number.isFinite(low) ? Math.min(Math.max(low, 0), 100) : 80;
    const highPct = Number.isFinite(high) ? Math.min(Math.max(high, 0), 100) : 95;
    return {
      rows,
      totalGrams,
      pureGrams,
      pureOzt,
      hasSpot,
      melt,
      lowOffer: (melt * Math.min(lowPct, highPct)) / 100,
      highOffer: (melt * Math.max(lowPct, highPct)) / 100,
      valuePerGram: totalGrams > 0 ? melt / totalGrams : 0,
      valuePerOzt: totalGrams > 0 ? (melt / totalGrams) * TROY_OUNCE_GRAMS : 0,
      spotPerOztUsd,
      validRate,
    };
  }, [items, spot, spotUnit, payoutLow, payoutHigh, currency, exchangeRate]);

  const labelClass = 'text-[10px] text-slate-400 font-semibold uppercase tracking-wider block mb-1';
  const inputClass = 'w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2.5 text-white text-sm font-mono focus:outline-none focus:border-white/40';
  const selectClass = inputClass + ' appearance-none cursor-pointer';

  return (
    <div className="w-full max-w-none bg-white border border-slate-100 rounded-3xl p-6 md:p-8 shadow-sm space-y-6 text-slate-800 animate-fade-in text-left">
      <div className="bg-[#1a1a1a] text-white rounded-2xl p-4 flex items-start space-x-3 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none select-none flex items-center justify-center overflow-hidden">
          <span className="text-white/[0.03] text-[80px] italic font-black tracking-tighter">SILVER</span>
        </div>
        <i className="fas fa-coins text-white text-base mt-0.5 relative z-10"></i>
        <div className="space-y-1 relative z-10">
          <span className="text-[10px] font-black text-white uppercase tracking-wider block">Privacy &amp; Security</span>
          <p className="text-[10px] text-slate-300 font-semibold leading-relaxed">
            All values are calculated locally in your browser. No data is ever uploaded.
          </p>
        </div>
      </div>

      <div className="bg-[#1a1a1a] text-white rounded-2xl relative overflow-hidden">
        <div className="relative z-10 p-5 md:p-6 space-y-6">
          {/* Spot and payout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className={labelClass}>Silver Spot Price</label>
              <div className="flex gap-2">
                <input type="text" inputMode="decimal" value={spot} onChange={(e) => setSpot(e.target.value)} placeholder="e.g. 41.76" className={inputClass} />
                <select value={spotUnit} onChange={(e) => setSpotUnit(e.target.value as 'ozt' | 'g')} className={selectClass + ' w-28'}>
                  <option value="ozt" className="bg-[#1a1a1a]">USD / oz t</option>
                  <option value="g" className="bg-[#1a1a1a]">USD / g</option>
                </select>
              </div>
            </div>
            <div>
              <label className={labelClass}>Dealer Payout Low %</label>
              <input type="text" inputMode="decimal" value={payoutLow} onChange={(e) => setPayoutLow(e.target.value)} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Dealer Payout High %</label>
              <input type="text" inputMode="decimal" value={payoutHigh} onChange={(e) => setPayoutHigh(e.target.value)} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Currency</label>
              <div className="flex gap-2">
                <select value={currency} onChange={(e) => setCurrency(e.target.value)} className={selectClass}>
                  {['USD', 'EUR', 'GBP', 'PKR', 'INR', 'CAD', 'AUD'].map((c) => (
                    <option key={c} value={c} className="bg-[#1a1a1a]">{c}</option>
                  ))}
                </select>
              </div>
            </div>
            {currency !== 'USD' && (
              <div>
                <label className={labelClass}>Exchange Rate (1 USD =)</label>
                <input type="text" inputMode="decimal" value={exchangeRate} onChange={(e) => setExchangeRate(e.target.value)} className={inputClass} />
              </div>
            )}
          </div>

          {/* Items */}
          <div className="space-y-3">
            <p className={labelClass}>Silver Items</p>
            {items.map((item) => (
              <div key={item.id} className="grid grid-cols-2 md:grid-cols-12 gap-2 items-end bg-white/5 border border-white/10 rounded-xl p-3">
                <div className="col-span-2 md:col-span-3">
                  <label className={labelClass}>Label</label>
                  <input type="text" value={item.label} onChange={(e) => updateItem(item.id, { label: e.target.value })} className={inputClass} />
                </div>
                <div className="md:col-span-2">
                  <label className={labelClass}>Weight</label>
                  <input type="text" inputMode="decimal" value={item.weight} onChange={(e) => updateItem(item.id, { weight: e.target.value })} placeholder="0.00" className={inputClass} />
                </div>
                <div className="md:col-span-3">
                  <label className={labelClass}>Unit</label>
                  <select value={item.unit} onChange={(e) => updateItem(item.id, { unit: e.target.value })} className={selectClass}>
                    {UNITS.map((u) => (
                      <option key={u.id} value={u.id} className="bg-[#1a1a1a]">{u.name}</option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-3">
                  <label className={labelClass}>Purity</label>
                  <select value={item.purity} onChange={(e) => updateItem(item.id, { purity: e.target.value })} className={selectClass}>
                    {PURITIES.map((p) => (
                      <option key={p.id} value={p.id} className="bg-[#1a1a1a]">{p.name}</option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-1 flex justify-end">
                  <button type="button" onClick={() => removeItem(item.id)} disabled={items.length === 1}
                    className="px-3 py-2.5 rounded-lg bg-white/10 border border-white/20 text-white text-xs hover:bg-white/20 disabled:opacity-40" aria-label="Remove item">
                    <i className="fas fa-trash"></i>
                  </button>
                </div>
                {item.purity === 'custom' && (
                  <div className="col-span-2 md:col-span-3">
                    <label className={labelClass}>Custom Purity %</label>
                    <input type="text" inputMode="decimal" value={item.customPurity} onChange={(e) => updateItem(item.id, { customPurity: e.target.value })} placeholder="0 - 100" className={inputClass} />
                  </div>
                )}
              </div>
            ))}
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={addItem}
                className="px-4 py-2.5 rounded-xl bg-white text-[#1a1a1a] text-xs font-bold hover:bg-slate-100 transition-colors">
                <i className="fas fa-plus mr-1.5"></i>Add Item
              </button>
              <button type="button" onClick={reset}
                className="px-4 py-2.5 rounded-xl bg-white/10 text-white border border-white/20 text-xs font-bold hover:bg-white/20 transition-colors">
                <i className="fas fa-undo mr-1.5"></i>Reset
              </button>
            </div>
          </div>

          {/* Results */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="bg-white/5 rounded-xl border border-white/10 p-4">
              <p className={labelClass}>Total Weight</p>
              <p className="text-xl font-bold font-mono">{result.totalGrams.toFixed(3)} g</p>
            </div>
            <div className="bg-white/5 rounded-xl border border-white/10 p-4">
              <p className={labelClass}>Pure Silver</p>
              <p className="text-xl font-bold font-mono">{result.pureGrams.toFixed(3)} g</p>
              <p className="text-[11px] text-slate-400 font-mono">{result.pureOzt.toFixed(4)} oz t</p>
            </div>
            <div className="bg-white/5 rounded-xl border border-white/10 p-4">
              <p className={labelClass}>Melt Value</p>
              <p className="text-xl font-bold font-mono">{result.hasSpot ? money(result.melt, currency) : '—'}</p>
            </div>
            <div className="bg-white/5 rounded-xl border border-white/10 p-4">
              <p className={labelClass}>Dealer Offer Range</p>
              <p className="text-lg font-bold font-mono">{result.hasSpot ? money(result.lowOffer, currency) + ' – ' + money(result.highOffer, currency) : '—'}</p>
            </div>
          </div>

          {!result.hasSpot && (
            <p className="text-xs text-amber-300 font-semibold">Enter today&apos;s silver spot price to calculate melt value and dealer offers.</p>
          )}

          {result.hasSpot && result.totalGrams > 0 && (
            <p className="text-[11px] text-slate-300">
              Average value at purity: {money(result.valuePerGram, currency)} per gram • {money(result.valuePerOzt, currency)} per troy ounce.
            </p>
          )}

          {/* Per-item table */}
          <div className="overflow-x-auto border border-white/10 rounded-xl">
            <table className="w-full text-xs">
              <thead className="bg-white/5 text-slate-400 uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="text-left px-3 py-2">Item</th>
                  <th className="text-right px-3 py-2">Weight (g)</th>
                  <th className="text-right px-3 py-2">Purity</th>
                  <th className="text-right px-3 py-2">Pure Silver (g)</th>
                  <th className="text-right px-3 py-2">Melt Value</th>
                </tr>
              </thead>
              <tbody>
                {result.rows.map((r) => {
                  const itemMelt = result.hasSpot ? (r.pureGrams / TROY_OUNCE_GRAMS) * result.spotPerOztUsd * result.validRate : 0;
                  return (
                    <tr key={r.item.id} className="border-t border-white/10">
                      <td className="px-3 py-2">{r.item.label || 'Item'}</td>
                      <td className="px-3 py-2 text-right font-mono">{r.grams.toFixed(3)}</td>
                      <td className="px-3 py-2 text-right font-mono">{r.invalidPurity ? 'Invalid' : (r.purity * 100).toFixed(1) + '%'}</td>
                      <td className="px-3 py-2 text-right font-mono">{r.pureGrams.toFixed(3)}</td>
                      <td className="px-3 py-2 text-right font-mono">{result.hasSpot ? money(itemMelt, currency) : '—'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <p className="text-[11px] text-slate-400 leading-relaxed">
            Melt value is the value of the pure silver content at the spot price you enter. It is not a sale offer; dealers usually pay a percentage of melt value. There is no live price feed, so check a current spot price before selling.
          </p>

          <div className="bg-white/5 rounded-xl p-4 border border-white/10 flex items-center gap-3">
            <i className="fas fa-external-link-alt text-slate-400 text-sm"></i>
            <p className="text-[11px] text-slate-300">
              Convert metal weights with the <Link href="/utility-tools/converter-tools/gold-precious-metal-weight-converter" className="text-white font-bold underline hover:text-slate-200">Gold Weight Converter</Link>, or convert currencies with the <Link href="/finance/calculators/currency-calculator" className="text-white font-bold underline hover:text-slate-200">Currency Calculator</Link>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
