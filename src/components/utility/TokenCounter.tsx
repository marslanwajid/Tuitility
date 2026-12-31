'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { LLM_MODELS, PRICING_AS_OF, PROVIDER_PRICING_URLS, type Provider } from '@/data/llmPricing';

type EncodingName = 'o200k_base' | 'cl100k_base' | 'o200k_harmony' | 'p50k_base' | 'r50k_base';

interface EncodingApi {
  encode: (text: string, options?: { disallowedSpecial?: Set<string> }) => number[];
  decode: (tokens: number[]) => string;
}

const ENCODINGS: { id: EncodingName; label: string }[] = [
  { id: 'o200k_base', label: 'o200k_base (matches GPT-5 counts in independent tests)' },
  { id: 'cl100k_base', label: 'cl100k_base (GPT-4, GPT-3.5)' },
  { id: 'o200k_harmony', label: 'o200k_harmony (gpt-oss)' },
  { id: 'p50k_base', label: 'p50k_base (older GPT-3 models)' },
  { id: 'r50k_base', label: 'r50k_base (GPT-2)' },
];

async function loadEncoding(name: EncodingName): Promise<EncodingApi> {
  switch (name) {
    case 'cl100k_base':
      return (await import('gpt-tokenizer/encoding/cl100k_base')) as unknown as EncodingApi;
    case 'o200k_harmony':
      return (await import('gpt-tokenizer/encoding/o200k_harmony')) as unknown as EncodingApi;
    case 'p50k_base':
      return (await import('gpt-tokenizer/encoding/p50k_base')) as unknown as EncodingApi;
    case 'r50k_base':
      return (await import('gpt-tokenizer/encoding/r50k_base')) as unknown as EncodingApi;
    default:
      return (await import('gpt-tokenizer/encoding/o200k_base')) as unknown as EncodingApi;
  }
}

interface TokenPiece {
  id: number;
  text: string;
}

const TOKEN_COLORS = [
  'bg-indigo-100 text-indigo-900',
  'bg-emerald-100 text-emerald-900',
  'bg-amber-100 text-amber-900',
  'bg-rose-100 text-rose-900',
  'bg-sky-100 text-sky-900',
  'bg-violet-100 text-violet-900',
];

const MAX_HIGHLIGHT_TOKENS = 3000;
const LARGE_INPUT = 1000000;

function parseNumber(value: string, fallback = 0): number {
  const n = parseFloat(value.replace(',', '.'));
  return Number.isFinite(n) && n >= 0 ? n : fallback;
}

function formatUsd(value: number): string {
  if (value === 0) return '$0.00';
  if (value < 0.01) return '$' + value.toFixed(6);
  if (value < 1) return '$' + value.toFixed(4);
  return '$' + value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function formatContext(n: number): string {
  if (n >= 1000000) return (n / 1000000).toFixed(n % 1000000 === 0 ? 0 : 2) + 'M';
  return Math.round(n / 1000) + 'K';
}

export default function TokenCounter() {
  const [text, setText] = useState('');
  const [encoding, setEncoding] = useState<EncodingName>('o200k_base');
  const [tokens, setTokens] = useState<TokenPiece[]>([]);
  const [counting, setCounting] = useState(false);
  const [error, setError] = useState('');
  const [showIds, setShowIds] = useState(false);
  const [expectedOutput, setExpectedOutput] = useState('500');
  const [requestsPerDay, setRequestsPerDay] = useState('1');
  const [daysPerMonth, setDaysPerMonth] = useState('30');
  const [cachedPct, setCachedPct] = useState('0');
  const [peakPricing, setPeakPricing] = useState(false);
  const [overrides, setOverrides] = useState<Record<string, string>>({});
  const [chatMode, setChatMode] = useState(false);
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([
    { role: 'system', content: '' },
    { role: 'user', content: '' },
  ]);
    const [copied, setCopied] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const runId = useRef(0);

  const chatText = useMemo(
    () => (chatMode ? messages.filter((m) => m.content).map((m) => m.role + ': ' + m.content).join('\n') : ''),
    [chatMode, messages]
  );
  const source = chatMode ? chatText : text;

  // Tokenize (debounced) with the selected encoding, loaded on demand.
  useEffect(() => {
    const id = ++runId.current;
    if (!source) {
      const reset = setTimeout(() => {
        setTokens([]);
        setCounting(false);
        setError('');
      }, 0);
      return () => clearTimeout(reset);
    }
    const delay = source.length > LARGE_INPUT ? 800 : 250;
    const timer = setTimeout(async () => {
      setCounting(true);
      try {
        const api = await loadEncoding(encoding);
        // Treat special-token strings such as <|endoftext|> as plain text.
        const ids = api.encode(source, { disallowedSpecial: new Set() });
        const pieces: TokenPiece[] = [];
        const limit = Math.min(ids.length, MAX_HIGHLIGHT_TOKENS);
        for (let i = 0; i < ids.length; i++) {
          if (i < limit) {
            let piece = '';
            try {
              piece = api.decode([ids[i]]);
            } catch {
              piece = '';
            }
            pieces.push({ id: ids[i], text: piece });
          }
        }
        if (id !== runId.current) return;
        // Keep the full count even when only part of the text is highlighted.
        setTokens(pieces.length === ids.length ? pieces : [...pieces, ...Array.from({ length: ids.length - pieces.length }, () => ({ id: -1, text: '' }))]);
        setError('');
      } catch {
        if (id !== runId.current) return;
        setError('Could not tokenize this text.');
        setTokens([]);
      } finally {
        if (id === runId.current) setCounting(false);
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [source, encoding]);

  const messageTokens = chatMode ? messages.filter((m) => m.content).length * 4 : 0;

  const tokenCount = tokens.length + messageTokens;
  const chars = source.length;
  const words = source.trim() ? source.trim().split(/\s+/).length : 0;
  const charsPerToken = tokens.length > 0 ? chars / tokens.length : 0;

  const outTokens = parseNumber(expectedOutput, 0);
  const reqPerDay = parseNumber(requestsPerDay, 0);
  const days = parseNumber(daysPerMonth, 0);
  const cachedShare = Math.min(100, parseNumber(cachedPct, 0)) / 100;

  const rows = useMemo(() => {
    return LLM_MODELS.map((model) => {
      const override = overrides[model.id];
      const baseTokens = override !== undefined && override !== '' ? parseNumber(override, tokenCount) : Math.round(tokenCount * model.tokenFactor);
      let input = model.input;
      let cached = model.cached;
      let output = model.output;
      let longApplied = false;
      if (model.peak && peakPricing) {
        input = model.peak.input;
        cached = model.peak.cached;
        output = model.peak.output;
      }
      if (model.longContext && baseTokens > model.longContext.threshold) {
        input = model.longContext.input;
        cached = model.longContext.cached;
        output = model.longContext.output;
        longApplied = true;
      }
      const inputCost = (baseTokens * (1 - cachedShare) * input) / 1e6 + (baseTokens * cachedShare * cached) / 1e6;
      const outputCost = (outTokens * output) / 1e6;
      const perRequest = inputCost + outputCost;
      const monthly = perRequest * reqPerDay * days;
      const fits = baseTokens + outTokens <= model.context;
      return { model, tokens: baseTokens, inputCost, outputCost, perRequest, monthly, fits, longApplied };
    });
  }, [overrides, tokenCount, cachedShare, outTokens, reqPerDay, days, peakPricing]);

  const handleFile = useCallback((file: File | undefined) => {
    if (!file) return;
    if (!/\.(txt|md|markdown)$/i.test(file.name) && !file.type.startsWith('text/')) {
      setError('Please upload a .txt or .md file.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setChatMode(false);
      setText(String(reader.result || ''));
    };
    reader.readAsText(file);
  }, []);

  const handleCopy = async () => {
    const lines = [
      'Tokens: ' + tokenCount,
      'Characters: ' + chars,
      'Words: ' + words,
      'Encoding: ' + encoding,
      '',
      ...rows.map((r) => r.model.name + ': ' + r.tokens + ' tokens, ' + formatUsd(r.perRequest) + ' per request, ' + formatUsd(r.monthly) + ' per month'),
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError('Could not copy results.');
    }
  };

  const handleClear = () => {
    setText('');
    setMessages([
      { role: 'system', content: '' },
      { role: 'user', content: '' },
    ]);
    setOverrides({});
    if (fileRef.current) fileRef.current.value = '';
  };

  const providers: Provider[] = ['OpenAI', 'Anthropic', 'Google', 'xAI', 'DeepSeek'];
  const inputClass = 'w-full bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-sm font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400';
  const labelClass = 'text-[10px] text-slate-500 font-extrabold uppercase tracking-wider block mb-1';

  return (
    <div className="w-full max-w-none bg-white border border-slate-100 rounded-3xl p-6 md:p-8 shadow-sm space-y-6 text-slate-800 animate-fade-in text-left">
      {/* Privacy Guard */}
      <div className="bg-[#1a1a1a] text-white rounded-2xl p-4 flex items-start space-x-3 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none select-none flex items-center justify-center overflow-hidden">
          <span className="text-white/[0.03] text-[80px] italic font-black tracking-tighter">TOKENS</span>
        </div>
        <i className="fas fa-shield-alt text-white text-base mt-0.5 relative z-10"></i>
        <div className="space-y-1 relative z-10">
          <span className="text-[10px] font-black text-white uppercase tracking-wider block">Privacy &amp; Security Guard</span>
          <p className="text-[10px] text-slate-300 font-semibold leading-relaxed">
            Your text is tokenized 100% locally inside your browser. Nothing you paste or upload is sent to any server.
          </p>
        </div>
      </div>

      {/* Input */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setChatMode(false)}
              className={'px-4 py-2 rounded-full text-xs font-extrabold border transition-colors ' + (!chatMode ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200')}>
              Plain Text
            </button>
            <button type="button" onClick={() => setChatMode(true)}
              className={'px-4 py-2 rounded-full text-xs font-extrabold border transition-colors ' + (chatMode ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200')}>
              Chat Messages
            </button>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-[10px] text-slate-500 font-extrabold uppercase tracking-wider">Encoding</label>
            <select value={encoding} onChange={(e) => setEncoding(e.target.value as EncodingName)}
              className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 max-w-[260px]">
              {ENCODINGS.map((e) => (
                <option key={e.id} value={e.id}>{e.label}</option>
              ))}
            </select>
          </div>
        </div>

        {!chatMode ? (
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste your prompt or text here to count tokens..."
            className="w-full min-h-[220px] p-5 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-800 placeholder:text-slate-400 font-medium resize-y focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400 transition-all"
          />
        ) : (
          <div className="space-y-3">
            {messages.map((m, i) => (
              <div key={i} className="flex flex-col sm:flex-row gap-2">
                <select value={m.role} onChange={(e) => setMessages((prev) => prev.map((x, j) => (j === i ? { ...x, role: e.target.value } : x)))}
                  className="sm:w-32 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800">
                  <option value="system">system</option>
                  <option value="user">user</option>
                  <option value="assistant">assistant</option>
                </select>
                <textarea value={m.content} onChange={(e) => setMessages((prev) => prev.map((x, j) => (j === i ? { ...x, content: e.target.value } : x)))}
                  placeholder="Message content..."
                  className="flex-1 min-h-[70px] p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder:text-slate-400" />
                <button type="button" onClick={() => setMessages((prev) => prev.filter((_, j) => j !== i))}
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50" aria-label="Remove message">
                  <i className="fas fa-times"></i>
                </button>
              </div>
            ))}
            <button type="button" onClick={() => setMessages((prev) => [...prev, { role: 'user', content: '' }])}
              className="px-4 py-2 rounded-full border border-slate-200 text-xs font-extrabold text-slate-700 hover:bg-slate-50">
              <i className="fas fa-plus mr-1.5 text-[10px]"></i>Add Message
            </button>
            <p className="text-[11px] text-slate-500 font-medium">
              Chat mode adds an estimate of about 4 tokens per message for role and formatting overhead. Actual overhead varies by provider.
            </p>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <label className="px-5 py-2.5 rounded-full bg-white text-slate-900 border border-slate-200 font-extrabold text-xs cursor-pointer hover:bg-slate-50">
              <i className="fas fa-upload mr-1.5 text-[10px]"></i>Upload .txt / .md
              <input ref={fileRef} type="file" accept=".txt,.md,.markdown,text/plain,text/markdown" className="hidden"
                onChange={(e) => handleFile(e.target.files?.[0])} />
            </label>
            <button type="button" onClick={handleClear}
              className="px-5 py-2.5 rounded-full bg-white text-slate-900 border border-slate-200 font-extrabold text-xs hover:bg-slate-50">
              <i className="fas fa-trash mr-1.5 text-[10px]"></i>Clear
            </button>
            <button type="button" onClick={handleCopy}
              className="px-5 py-2.5 rounded-full bg-white text-slate-900 border border-slate-200 font-extrabold text-xs hover:bg-slate-50">
              <i className="fas fa-copy mr-1.5 text-[10px]"></i>{copied ? 'Copied!' : 'Copy Results'}
            </button>
          </div>
          <span className="text-[10px] text-slate-500 font-bold">
            {counting ? (source.length > LARGE_INPUT ? 'Counting large input...' : 'Counting...') : chars.toLocaleString() + ' characters • ' + words.toLocaleString() + ' words'}
          </span>
        </div>
        {error && <p className="text-xs font-bold text-red-600">{error}</p>}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Tokens', value: tokenCount.toLocaleString() },
          { label: 'Characters', value: chars.toLocaleString() },
          { label: 'Words', value: words.toLocaleString() },
          { label: 'Chars / Token', value: charsPerToken ? charsPerToken.toFixed(2) : '0' },
        ].map((s) => (
          <div key={s.label} className="bg-slate-50/60 border border-slate-150 rounded-2xl p-4">
            <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">{s.label}</p>
            <p className="text-2xl font-black text-slate-900 mt-1 font-mono">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Token boundaries */}
      <div className="bg-slate-50/60 border border-slate-150 rounded-3xl p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
            <i className="fas fa-palette mr-2 text-slate-400"></i>Token Boundaries
          </span>
          <label className="flex items-center gap-2 text-[11px] font-bold text-slate-600 cursor-pointer">
            <input type="checkbox" checked={showIds} onChange={(e) => setShowIds(e.target.checked)} />
            Show token IDs
          </label>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-4 text-sm leading-7 whitespace-pre-wrap break-words max-h-[320px] overflow-y-auto font-mono">
          {tokens.length === 0 ? (
            <span className="text-slate-400 font-sans">Tokens will be highlighted here.</span>
          ) : (
            tokens.slice(0, MAX_HIGHLIGHT_TOKENS).map((t, i) => (
              <span key={i} className={'rounded px-0.5 ' + TOKEN_COLORS[i % TOKEN_COLORS.length]} title={'Token ' + (i + 1) + ' • ID ' + t.id}>
                {t.text || (t.text === '' ? '\uFFFD' : t.text)}
                {showIds && <sup className="text-[8px] opacity-60 ml-0.5">{t.id}</sup>}
              </span>
            ))
          )}
        </div>
        {tokens.length > MAX_HIGHLIGHT_TOKENS && (
          <p className="text-[11px] text-slate-500 font-medium">
            Showing the first {MAX_HIGHLIGHT_TOKENS.toLocaleString()} of {tokens.length.toLocaleString()} tokens. The counts above include all tokens.
          </p>
        )}
      </div>

      {/* Cost settings */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div>
          <label className={labelClass}>Expected Output Tokens</label>
          <input type="number" min={0} value={expectedOutput} onChange={(e) => setExpectedOutput(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Requests / Day</label>
          <input type="number" min={0} value={requestsPerDay} onChange={(e) => setRequestsPerDay(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Days / Month</label>
          <input type="number" min={0} value={daysPerMonth} onChange={(e) => setDaysPerMonth(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Cached Input %</label>
          <input type="number" min={0} max={100} value={cachedPct} onChange={(e) => setCachedPct(e.target.value)} className={inputClass} />
        </div>
      </div>
      <label className="flex items-center gap-2 text-xs font-bold text-slate-600 cursor-pointer">
        <input type="checkbox" checked={peakPricing} onChange={(e) => setPeakPricing(e.target.checked)} />
        Use DeepSeek peak-hour pricing
      </label>

      {/* Model table */}
      <div className="border border-slate-150 rounded-3xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="text-left px-3 py-3 font-extrabold">Model</th>
                <th className="text-right px-3 py-3 font-extrabold">Tokens</th>
                <th className="text-right px-3 py-3 font-extrabold">Input Cost</th>
                <th className="text-right px-3 py-3 font-extrabold">Output Cost</th>
                <th className="text-right px-3 py-3 font-extrabold">Per Request</th>
                <th className="text-right px-3 py-3 font-extrabold">Monthly</th>
                <th className="text-left px-3 py-3 font-extrabold min-w-[150px]">Context Fit</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const used = r.tokens + outTokens;
                const pct = Math.min(100, (used / r.model.context) * 100);
                return (
                  <tr key={r.model.id} className="border-t border-slate-100 align-top">
                    <td className="px-3 py-3">
                      <p className="font-extrabold text-slate-900">{r.model.name}</p>
                      <p className="text-[10px] text-slate-500 font-medium">{r.model.provider} • {r.model.accuracy}</p>
                      {r.longApplied && <p className="text-[10px] text-amber-600 font-bold">Long-context rates applied</p>}
                    </td>
                    <td className="px-3 py-3 text-right">
                      <input
                        type="number"
                        min={0}
                        value={overrides[r.model.id] ?? ''}
                        placeholder={String(r.tokens)}
                        onChange={(e) => setOverrides((prev) => ({ ...prev, [r.model.id]: e.target.value }))}
                        className="w-20 bg-white border border-slate-200 rounded-lg px-2 py-1 text-right font-mono text-xs"
                        aria-label={'Override token count for ' + r.model.name}
                      />
                    </td>
                    <td className="px-3 py-3 text-right font-mono">{formatUsd(r.inputCost)}</td>
                    <td className="px-3 py-3 text-right font-mono">{formatUsd(r.outputCost)}</td>
                    <td className="px-3 py-3 text-right font-mono font-bold">{formatUsd(r.perRequest)}</td>
                    <td className="px-3 py-3 text-right font-mono">{formatUsd(r.monthly)}</td>
                    <td className="px-3 py-3">
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className={'h-full ' + (r.fits ? 'bg-emerald-500' : 'bg-red-500')} style={{ width: Math.max(pct, used > 0 ? 2 : 0) + '%' }}></div>
                      </div>
                      <p className="text-[10px] text-slate-500 mt-1 font-medium">
                        {formatContext(r.model.context)} • {r.fits ? 'Fits' : 'Exceeds context'}
                      </p>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="text-[11px] text-slate-500 font-medium space-y-1.5 leading-relaxed">
        <p>
          Pricing as of {PRICING_AS_OF}. Prices are per 1 million tokens and can change; check the provider pages:{' '}
          {providers.map((p, i) => (
            <span key={p}>
              <a href={PROVIDER_PRICING_URLS[p]} target="_blank" rel="noopener noreferrer" className="font-bold text-slate-800 underline">{p}</a>
              {i < providers.length - 1 ? ', ' : '.'}
            </span>
          ))}
        </p>
        <p>
          Counts for non-OpenAI models are estimates based on the OpenAI tokenizer. Newer Claude models can use about 30% more tokens, so those rows apply a 1.3 multiplier. Type a number in the Tokens column to override a row. Message formatting, tool definitions and images add tokens that are not counted here. Reasoning tokens are billed as output.
        </p>
      </div>
    </div>
  );
}
