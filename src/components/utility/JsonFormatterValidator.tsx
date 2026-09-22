'use client';

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import confetti from 'canvas-confetti';

type IndentMode = '2' | '4' | '3' | 'tab';
type ActiveTab = 'editor' | 'tree' | 'typescript' | 'yaml' | 'csv';

interface ParseError {
  message: string;
  line: number;
  column: number;
  snippet?: string;
  suggestion?: string;
}

interface JsonStats {
  sizeBytes: number;
  characters: number;
  lines: number;
  totalKeys: number;
  maxDepth: number;
  objectCount: number;
  arrayCount: number;
  stringCount: number;
  numberCount: number;
  booleanCount: number;
  nullCount: number;
}

const SAMPLE_JSONS: Record<string, string> = {
  userApi: JSON.stringify(
    {
      status: 'success',
      statusCode: 200,
      timestamp: '2026-09-22T10:45:00Z',
      data: {
        page: 1,
        perPage: 3,
        totalUsers: 1420,
        users: [
          {
            id: 'usr_94a28f',
            name: 'Sophia Chen',
            email: 'sophia.chen@example.com',
            role: 'Lead Architect',
            isActive: true,
            skills: ['TypeScript', 'React', 'GraphQL', 'Next.js'],
            address: {
              city: 'San Francisco',
              state: 'CA',
              country: 'USA',
              zipCode: '94107',
            },
            stats: {
              commits: 842,
              reviewsCompleted: 156,
              rating: 4.95,
            },
          },
          {
            id: 'usr_b107c3',
            name: 'Marcus Vance',
            email: 'm.vance@techdev.org',
            role: 'Site Reliability Engineer',
            isActive: false,
            skills: ['Kubernetes', 'Go', 'Terraform', 'Prometheus'],
            address: {
              city: 'Berlin',
              country: 'Germany',
              zipCode: '10115',
            },
            stats: {
              commits: 412,
              reviewsCompleted: 98,
              rating: 4.8,
            },
          },
          {
            id: 'usr_c8901e',
            name: 'Elena Rostova',
            email: 'elena@datadrive.ai',
            role: 'Data Scientist',
            isActive: true,
            skills: ['Python', 'PyTorch', 'SQL', 'FastAPI'],
            address: null,
            stats: {
              commits: 620,
              reviewsCompleted: 210,
              rating: 5.0,
            },
          },
        ],
      },
    },
    null,
    2
  ),
  ecommerceOrder: JSON.stringify(
    {
      orderId: 'ORD-2026-88391',
      customer: {
        id: 'cust_8721',
        fullName: 'Alexander Wright',
        tier: 'Platinum',
        verified: true,
      },
      payment: {
        method: 'credit_card',
        currency: 'USD',
        subtotal: 349.99,
        tax: 28.0,
        shippingFee: 0.0,
        discountCode: 'SUMMER2026',
        total: 377.99,
        isSettled: true,
      },
      items: [
        {
          sku: 'TECH-ANC-700',
          title: 'Wireless Noise Cancelling Headphones',
          quantity: 1,
          unitPrice: 279.99,
          inStock: true,
        },
        {
          sku: 'ACC-BRD-USBC',
          title: 'Braided USB-C Cable (2m)',
          quantity: 2,
          unitPrice: 35.0,
          inStock: true,
        },
      ],
      shippingAddress: {
        street: '742 Evergreen Terrace',
        city: 'Springfield',
        state: 'OR',
        postalCode: '97477',
      },
    },
    null,
    2
  ),
  geoJson: JSON.stringify(
    {
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          properties: {
            name: 'Eiffel Tower',
            city: 'Paris',
            heightMeters: 330,
            visitedByTouristsPerYear: 7000000,
          },
          geometry: {
            type: 'Point',
            coordinates: [2.2945, 48.8584],
          },
        },
        {
          type: 'Feature',
          properties: {
            name: 'Golden Gate Bridge',
            city: 'San Francisco',
            lengthMeters: 2737,
            openedYear: 1937,
          },
          geometry: {
            type: 'Point',
            coordinates: [-122.4783, 37.8199],
          },
        },
      ],
    },
    null,
    2
  ),
  config: JSON.stringify(
    {
      appName: 'Tuitility Engine',
      version: '2.5.0',
      environment: 'production',
      server: {
        port: 8080,
        host: '0.0.0.0',
        ssl: {
          enabled: true,
          certPath: '/etc/ssl/certs/tuitility.crt',
          keyPath: '/etc/ssl/private/tuitility.key',
        },
      },
      database: {
        client: 'postgres',
        pool: { min: 2, max: 20 },
        timeoutMs: 5000,
      },
      features: {
        enableAiSuggestions: true,
        betaPlayground: true,
        telemetry: false,
        cacheTtlSeconds: 3600,
      },
    },
    null,
    2
  ),
};

export default function JsonFormatterValidator() {
  const [inputJson, setInputJson] = useState<string>(SAMPLE_JSONS.userApi);
  const [indentMode, setIndentMode] = useState<IndentMode>('2');
  const [activeTab, setActiveTab] = useState<ActiveTab>('editor');
  const [parseError, setParseError] = useState<ParseError | null>(null);
  const [isValid, setIsValid] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [treeExpanded, setTreeExpanded] = useState<Record<string, boolean>>({});
  const [copyFeedback, setCopyFeedback] = useState<string | null>(null);
  const [repairedNotice, setRepairedNotice] = useState<string | null>(null);
  const [parsedData, setParsedData] = useState<any>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const editorTextareaRef = useRef<HTMLTextAreaElement>(null);

  // Synchronized Line numbers calculation
  const lineCount = useMemo(() => {
    return inputJson.split('\n').length || 1;
  }, [inputJson]);

  // Compute indentation string
  const getIndent = useCallback((mode: IndentMode) => {
    switch (mode) {
      case '2':
        return 2;
      case '3':
        return 3;
      case '4':
        return 4;
      case 'tab':
        return '\t';
      default:
        return 2;
    }
  }, []);

  // Precise error locator for JSON.parse error messages
  const calculateErrorPosition = (raw: string, err: Error): ParseError => {
    const msg = err.message;
    let line = 1;
    let column = 1;
    let position = -1;

    // Pattern 1: "at position X"
    const posMatch = msg.match(/at position (\d+)/i);
    if (posMatch) {
      position = parseInt(posMatch[1], 10);
    } else {
      // Pattern 2: "line X column Y"
      const lineColMatch = msg.match(/line (\d+) column (\d+)/i);
      if (lineColMatch) {
        line = parseInt(lineColMatch[1], 10);
        column = parseInt(lineColMatch[2], 10);
      }
    }

    if (position >= 0 && position <= raw.length) {
      const upToError = raw.slice(0, position);
      const lines = upToError.split('\n');
      line = lines.length;
      column = lines[lines.length - 1].length + 1;
    }

    // Extract snippet around the error line
    const rawLines = raw.split('\n');
    const targetLine = rawLines[line - 1] || '';
    const prevLine = line > 1 ? rawLines[line - 2] : null;
    const nextLine = line < rawLines.length ? rawLines[line] : null;

    let snippet = '';
    if (prevLine !== null) snippet += `L${line - 1}: ${prevLine}\n`;
    snippet += `L${line}: ${targetLine}\n`;
    if (targetLine) {
      const pointer = ' '.repeat(Math.max(0, column + String(line).length + 2)) + '^--- syntax error here';
      snippet += pointer + '\n';
    }
    if (nextLine !== null) snippet += `L${line + 1}: ${nextLine}`;

    // Intelligent Diagnosis
    let suggestion = 'Check for misplaced commas, unclosed brackets, or unescaped characters.';
    if (targetLine.includes("'")) {
      suggestion = 'Single quotes are not valid in JSON. JSON specification (RFC 8259) strictly requires double quotes ("...). Click "Auto-Repair" to fix.';
    } else if (/,\s*[}\]]/.test(targetLine) || (nextLine && /^\s*[}\]]/.test(nextLine) && targetLine.trim().endsWith(','))) {
      suggestion = 'Trailing comma detected before closing bracket or brace. Standard JSON prohibits trailing commas. Click "Auto-Repair" to strip.';
    } else if (/\/\//.test(targetLine) || /\/\*/.test(targetLine)) {
      suggestion = 'Comments (// or /* */) are not supported in standard JSON. Click "Auto-Repair" to automatically remove comments.';
    } else if (/([{,]\s*)([a-zA-Z0-9_$-]+)\s*:/.test(targetLine)) {
      suggestion = 'Unquoted object property key detected. JSON keys must be wrapped in double quotes (e.g. "key": value). Click "Auto-Repair" to fix.';
    } else if (/\b(True|False|None)\b/.test(targetLine)) {
      suggestion = 'Python-style literals (True, False, None) detected. JSON requires lowercase true, false, and null.';
    }

    return {
      message: msg,
      line,
      column,
      snippet,
      suggestion,
    };
  };

  // Live validator on change
  useEffect(() => {
    if (!inputJson.trim()) {
      setIsValid(true);
      setParseError(null);
      setParsedData(null);
      return;
    }

    try {
      const parsed = JSON.parse(inputJson);
      setIsValid(true);
      setParseError(null);
      setParsedData(parsed);
    } catch (err: any) {
      setIsValid(false);
      const errInfo = calculateErrorPosition(inputJson, err);
      setParseError(errInfo);
      setParsedData(null);
    }
  }, [inputJson]);

  // Compute comprehensive document statistics
  const stats: JsonStats = useMemo(() => {
    const raw = inputJson;
    const sizeBytes = new Blob([raw]).size;
    const characters = raw.length;
    const lines = raw.split('\n').length;

    let totalKeys = 0;
    let maxDepth = 0;
    let objectCount = 0;
    let arrayCount = 0;
    let stringCount = 0;
    let numberCount = 0;
    let booleanCount = 0;
    let nullCount = 0;

    if (parsedData !== null && typeof parsedData === 'object') {
      const traverse = (node: any, currentDepth: number) => {
        if (currentDepth > maxDepth) maxDepth = currentDepth;

        if (node === null) {
          nullCount++;
          return;
        }

        if (Array.isArray(node)) {
          arrayCount++;
          node.forEach((item) => traverse(item, currentDepth + 1));
          return;
        }

        if (typeof node === 'object') {
          objectCount++;
          const keys = Object.keys(node);
          totalKeys += keys.length;
          keys.forEach((key) => traverse(node[key], currentDepth + 1));
          return;
        }

        if (typeof node === 'string') stringCount++;
        else if (typeof node === 'number') numberCount++;
        else if (typeof node === 'boolean') booleanCount++;
      };

      traverse(parsedData, 1);
    }

    return {
      sizeBytes,
      characters,
      lines,
      totalKeys,
      maxDepth,
      objectCount,
      arrayCount,
      stringCount,
      numberCount,
      booleanCount,
      nullCount,
    };
  }, [inputJson, parsedData]);

  // Format / Pretty Print Action
  const handleFormat = (customIndent?: IndentMode) => {
    const mode = customIndent || indentMode;
    if (!inputJson.trim()) return;

    try {
      const parsed = JSON.parse(inputJson);
      const indent = getIndent(mode);
      const formatted = JSON.stringify(parsed, null, indent);
      setInputJson(formatted);
      setRepairedNotice(null);
      triggerConfetti(0.3);
    } catch (err: any) {
      // If broken, attempt repair first
      handleAutoRepair(true);
    }
  };

  // Minify Action
  const handleMinify = () => {
    if (!inputJson.trim()) return;
    try {
      const parsed = JSON.parse(inputJson);
      const minified = JSON.stringify(parsed);
      setInputJson(minified);
      setRepairedNotice('JSON successfully minified to a compact single line.');
    } catch (err: any) {
      handleAutoRepair(true, true);
    }
  };

  // Sort Keys alphabetically (A-Z)
  const handleSortKeys = (order: 'asc' | 'desc' = 'asc') => {
    if (!parsedData || typeof parsedData !== 'object') return;

    const sortObject = (obj: any): any => {
      if (Array.isArray(obj)) {
        return obj.map(sortObject);
      }
      if (obj !== null && typeof obj === 'object') {
        const sortedKeys = Object.keys(obj).sort((a, b) => {
          return order === 'asc' ? a.localeCompare(b) : b.localeCompare(a);
        });
        const result: Record<string, any> = {};
        sortedKeys.forEach((key) => {
          result[key] = sortObject(obj[key]);
        });
        return result;
      }
      return obj;
    };

    const sorted = sortObject(parsedData);
    const indent = getIndent(indentMode);
    setInputJson(JSON.stringify(sorted, null, indent));
    setRepairedNotice(`Object keys sorted in ${order.toUpperCase()} order.`);
  };

  // Intelligent Auto-Repair Engine
  const handleAutoRepair = (formatAfter = false, minifyAfter = false) => {
    if (!inputJson.trim()) return;

    let repaired = inputJson;

    // 1. Strip multi-line comments /* ... */
    repaired = repaired.replace(/\/\*[\s\S]*?\*\//g, '');

    // 2. Strip single-line comments // ...
    repaired = repaired.replace(/(^|[^\\])\/\/.*$/gm, '$1');

    // 3. Replace Python constants: True -> true, False -> false, None -> null
    repaired = repaired.replace(/\bTrue\b/g, 'true');
    repaired = repaired.replace(/\bFalse\b/g, 'false');
    repaired = repaired.replace(/\bNone\b/g, 'null');

    // 4. Fix trailing commas before closing brackets or braces
    repaired = repaired.replace(/,\s*([\]}])/g, '$1');

    // 5. Quote unquoted property names: { foo: 123 } -> { "foo": 123 }
    repaired = repaired.replace(/([{,]\s*)([a-zA-Z0-9_$-]+)\s*:/g, '$1"$2":');

    // 6. Convert single-quoted strings to double-quoted strings (handling escaped quotes)
    repaired = repaired.replace(/'([^'\\]*(?:\\.[^'\\]*)*)'/g, (_, match) => {
      const converted = match.replace(/"/g, '\\"').replace(/\\'/g, "'");
      return `"${converted}"`;
    });

    // 7. Fix unescaped newlines in strings
    // Validate if it parses now
    try {
      const testParse = JSON.parse(repaired);
      const indent = getIndent(indentMode);
      const output = minifyAfter ? JSON.stringify(testParse) : formatAfter ? JSON.stringify(testParse, null, indent) : repaired;
      setInputJson(output);
      setRepairedNotice('Auto-Repair successfully fixed syntax issues (trailing commas, single quotes, comments, or unquoted keys).');
      triggerConfetti(0.2);
    } catch (err: any) {
      setRepairedNotice('Auto-Repair resolved partial issues, but further structural fixes are required.');
      setInputJson(repaired);
    }
  };

  // String Escaping / Unescaping
  const handleToggleEscape = () => {
    if (!inputJson.trim()) return;

    // If already stringified/escaped, attempt unescape
    if (inputJson.startsWith('"') && inputJson.endsWith('"')) {
      try {
        const unescaped = JSON.parse(inputJson);
        setInputJson(unescaped);
        setRepairedNotice('Unescaped JSON string successfully.');
        return;
      } catch {}
    }

    // Otherwise escape the entire JSON as a string literal
    const escaped = JSON.stringify(inputJson);
    setInputJson(escaped);
    setRepairedNotice('JSON escaped as a string literal (ready for embedding in code).');
  };

  // Copy to clipboard
  const handleCopy = (textToCopy?: string, label = 'JSON') => {
    const text = textToCopy !== undefined ? textToCopy : inputJson;
    if (!text) return;

    navigator.clipboard.writeText(text).then(() => {
      setCopyFeedback(`${label} copied to clipboard!`);
      setTimeout(() => setCopyFeedback(null), 2500);
    });
  };

  // Download File
  const handleDownload = (format: 'json' | 'yaml' | 'csv' | 'ts' = 'json') => {
    let content = inputJson;
    let filename = 'formatted.json';
    let mime = 'application/json';

    if (format === 'yaml') {
      content = generateYaml;
      filename = 'converted.yaml';
      mime = 'text/yaml';
    } else if (format === 'csv') {
      content = generateCsv;
      filename = 'exported.csv';
      mime = 'text/csv';
    } else if (format === 'ts') {
      content = generateTypeScript;
      filename = 'types.d.ts';
      mime = 'text/typescript';
    }

    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // File Upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        setInputJson(content);
        setRepairedNotice(`Loaded file: ${file.name} (${(file.size / 1024).toFixed(1)} KB)`);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  // Confetti trigger
  const triggerConfetti = (ratio = 0.25) => {
    confetti({
      particleCount: Math.round(50 * ratio),
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#1a1a1a', '#4f46e5', '#10b981', '#f59e0b'],
    });
  };

  // --- GENERATORS ---

  // 1. TypeScript Interface Generator
  const generateTypeScript = useMemo(() => {
    if (!parsedData || typeof parsedData !== 'object') {
      return '// Provide valid JSON object or array to generate TypeScript definitions.';
    }

    const interfaces: string[] = [];
    const createdTypes = new Set<string>();

    const toPascalCase = (str: string) => {
      return str
        .replace(/[-_](\w)/g, (_, c) => c.toUpperCase())
        .replace(/^\w/, (c) => c.toUpperCase());
    };

    const inferType = (val: any, propName = 'Root'): string => {
      if (val === null) return 'null';
      if (Array.isArray(val)) {
        if (val.length === 0) return 'any[]';
        const itemType = inferType(val[0], propName.endsWith('s') ? propName.slice(0, -1) : `${propName}Item`);
        return `${itemType}[]`;
      }
      if (typeof val === 'object') {
        const typeName = toPascalCase(propName);
        if (!createdTypes.has(typeName)) {
          createdTypes.add(typeName);
          const fields = Object.entries(val).map(([k, v]) => {
            const safeKey = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(k) ? k : `"${k}"`;
            return `  ${safeKey}: ${inferType(v, k)};`;
          });
          interfaces.push(`export interface ${typeName} {\n${fields.join('\n')}\n}`);
        }
        return typeName;
      }
      return typeof val;
    };

    if (Array.isArray(parsedData)) {
      const baseType = inferType(parsedData[0] || {}, 'Item');
      return `${interfaces.reverse().join('\n\n')}\n\nexport type Root = ${baseType}[];`;
    }

    inferType(parsedData, 'Root');
    return interfaces.reverse().join('\n\n');
  }, [parsedData]);

  // 2. YAML Generator
  const generateYaml = useMemo(() => {
    if (!parsedData) return '# Provide valid JSON to convert to YAML';

    const stringifyYaml = (obj: any, depth = 0): string => {
      const indent = '  '.repeat(depth);
      if (obj === null) return 'null\n';
      if (typeof obj === 'string') {
        if (obj.includes('\n') || obj.includes(':') || obj.includes('#')) {
          return `"${obj.replace(/"/g, '\\"')}"\n`;
        }
        return `${obj}\n`;
      }
      if (typeof obj !== 'object') return `${obj}\n`;

      let out = '';
      if (Array.isArray(obj)) {
        if (obj.length === 0) return '[]\n';
        obj.forEach((item) => {
          if (typeof item === 'object' && item !== null && !Array.isArray(item)) {
            const entries = Object.entries(item);
            if (entries.length > 0) {
              const [firstKey, firstVal] = entries[0];
              out += `${indent}- ${firstKey}: ${stringifyYaml(firstVal, depth + 2).trimStart()}`;
              entries.slice(1).forEach(([k, v]) => {
                out += `${indent}  ${k}: ${stringifyYaml(v, depth + 2).trimStart()}`;
              });
            } else {
              out += `${indent}- {}\n`;
            }
          } else {
            out += `${indent}- ${stringifyYaml(item, depth + 1).trimStart()}`;
          }
        });
        return out;
      }

      const keys = Object.keys(obj);
      if (keys.length === 0) return '{}\n';
      keys.forEach((k) => {
        const v = obj[k];
        if (typeof v === 'object' && v !== null) {
          out += `${indent}${k}:\n${stringifyYaml(v, depth + 1)}`;
        } else {
          out += `${indent}${k}: ${stringifyYaml(v, depth + 1).trimStart()}`;
        }
      });
      return out;
    };

    return stringifyYaml(parsedData).trim();
  }, [parsedData]);

  // 3. CSV Generator (for arrays of objects)
  const generateCsv = useMemo(() => {
    if (!parsedData) return 'No valid JSON provided.';
    let arr: any[] = [];

    if (Array.isArray(parsedData)) {
      arr = parsedData;
    } else if (typeof parsedData === 'object') {
      // Find the first array property inside object (e.g. users, items, data)
      const arrayProp = Object.values(parsedData).find((v) => Array.isArray(v));
      if (arrayProp && Array.isArray(arrayProp)) {
        arr = arrayProp;
      } else {
        arr = [parsedData];
      }
    }

    if (!arr.length || typeof arr[0] !== 'object' || arr[0] === null) {
      return 'JSON structure cannot be flattened to tabular CSV. Ensure data is an array of objects (e.g. [{ id: 1, name: "Alice" }]).';
    }

    // Collect all distinct keys across all records
    const headers = Array.from(
      new Set(
        arr.reduce<string[]>((acc, item) => {
          if (typeof item === 'object' && item !== null) {
            return acc.concat(Object.keys(item));
          }
          return acc;
        }, [])
      )
    );

    const escapeCsvCell = (val: any): string => {
      if (val === null || val === undefined) return '';
      if (typeof val === 'object') return `"${JSON.stringify(val).replace(/"/g, '""')}"`;
      const str = String(val);
      if (str.includes(',') || str.includes('"') || str.includes('\n')) {
        return `"${str.replace(/"/g, '""')}"`;
      }
      return str;
    };

    const csvRows = [
      headers.join(','),
      ...arr.map((row) => headers.map((h) => escapeCsvCell(row[h])).join(',')),
    ];

    return csvRows.join('\n');
  }, [parsedData]);

  // Tree View Helper Component
  const renderTreeNode = (keyName: string | number, value: any, path: string, depth = 0) => {
    const isExpanded = treeExpanded[path] !== false; // Default expanded
    const isObject = value !== null && typeof value === 'object';
    const isArray = Array.isArray(value);

    // Filter check
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchKey = String(keyName).toLowerCase().includes(q);
      const matchValue = !isObject && String(value).toLowerCase().includes(q);
      const matchPath = path.toLowerCase().includes(q);
      if (!matchKey && !matchValue && !matchPath && !JSON.stringify(value).toLowerCase().includes(q)) {
        return null;
      }
    }

    const toggleExpand = () => {
      setTreeExpanded((prev) => ({ ...prev, [path]: !isExpanded }));
    };

    return (
      <div key={path} className="flex flex-col text-xs font-mono select-text" style={{ paddingLeft: depth > 0 ? '1.25rem' : '0' }}>
        <div className="flex items-center py-1 px-1.5 rounded-lg hover:bg-slate-100/70 transition-colors group">
          {isObject ? (
            <button
              onClick={toggleExpand}
              className="w-4 h-4 flex items-center justify-center text-slate-400 hover:text-slate-800 mr-1.5 cursor-pointer text-[10px]"
            >
              <i className={`fas fa-chevron-${isExpanded ? 'down' : 'right'} transition-transform`}></i>
            </button>
          ) : (
            <span className="w-4 mr-1.5 inline-block text-slate-300 text-center">•</span>
          )}

          {/* Key name */}
          <span className="font-bold text-slate-800 mr-1.5">
            {typeof keyName === 'number' ? `[${keyName}]` : `"${keyName}"`}:
          </span>

          {/* Type Badge & Value preview */}
          {isObject ? (
            <span
              onClick={toggleExpand}
              className="cursor-pointer text-[11px] font-semibold text-slate-500 hover:text-slate-900 bg-slate-100 px-2 py-0.5 rounded-md"
            >
              {isArray ? `Array [${value.length}]` : `Object {${Object.keys(value).length}}`}
            </span>
          ) : (
            <span
              className={`font-semibold text-[11px] ${
                typeof value === 'string'
                  ? 'text-emerald-600'
                  : typeof value === 'number'
                  ? 'text-indigo-600'
                  : typeof value === 'boolean'
                  ? 'text-amber-600'
                  : 'text-rose-500'
              }`}
            >
              {value === null ? 'null' : typeof value === 'string' ? `"${value}"` : String(value)}
            </span>
          )}

          {/* Quick Copy JSONPath Button on Hover */}
          <button
            onClick={() => handleCopy(path, 'JSONPath')}
            title={`Copy JSONPath: ${path}`}
            className="ml-auto opacity-0 group-hover:opacity-100 text-[10px] text-slate-400 hover:text-slate-800 bg-white border border-slate-200 px-1.5 py-0.5 rounded transition-all cursor-pointer shadow-2xs"
          >
            <i className="fas fa-link mr-1"></i>Path
          </button>
        </div>

        {/* Children if object & expanded */}
        {isObject && isExpanded && (
          <div className="border-l border-slate-200/60 ml-2 pl-1">
            {isArray
              ? value.map((item: any, idx: number) => renderTreeNode(idx, item, `${path}[${idx}]`, depth + 1))
              : Object.keys(value).map((k) => renderTreeNode(k, value[k], `${path}.${k}`, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="w-full max-w-6xl mx-auto flex flex-col space-y-6">
      {/* 1. Header Action Toolbar */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-4 md:p-6 shadow-sm flex flex-col gap-4">
        {/* Top Controls Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-2xl bg-slate-900 text-white flex items-center justify-center text-lg shadow-sm">
              <i className="fas fa-code"></i>
            </div>
            <div>
              <h2 className="text-base font-extrabold text-slate-900 font-display flex items-center gap-2">
                JSON Formatter &amp; Validator
                {isValid ? (
                  <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-200/60 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full">
                    <i className="fas fa-check-circle"></i> Valid JSON
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 bg-rose-50 text-rose-700 border border-rose-200/60 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full">
                    <i className="fas fa-exclamation-triangle"></i> Syntax Error
                  </span>
                )}
              </h2>
              <p className="text-xs text-slate-400 font-medium">
                RFC 8259 Compliant • Instant Pretty Print, Lint, Repair &amp; TypeScript Generator
              </p>
            </div>
          </div>

          {/* Preset Samples Selector */}
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold text-slate-400 hidden sm:inline">Samples:</span>
            <select
              onChange={(e) => {
                const sample = SAMPLE_JSONS[e.target.value];
                if (sample) setInputJson(sample);
              }}
              defaultValue="userApi"
              className="bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold rounded-xl px-3 py-2 outline-none focus:border-slate-400 cursor-pointer"
            >
              <option value="userApi">User Directory API</option>
              <option value="ecommerceOrder">E-Commerce Order</option>
              <option value="geoJson">GeoJSON Features</option>
              <option value="config">Server Configuration</option>
            </select>

            {/* Hidden file upload */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              accept=".json,.txt,application/json"
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <i className="fas fa-folder-open text-xs"></i>
              <span className="hidden sm:inline">Upload</span>
            </button>
          </div>
        </div>

        {/* Action Buttons Row */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Format & Indent Group */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center bg-slate-100 p-1 rounded-xl">
              {(['2', '4', '3', 'tab'] as IndentMode[]).map((mode) => (
                <button
                  key={mode}
                  onClick={() => {
                    setIndentMode(mode);
                    handleFormat(mode);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    indentMode === mode
                      ? 'bg-slate-900 text-white shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {mode === 'tab' ? 'Tab' : `${mode} Spaces`}
                </button>
              ))}
            </div>

            <button
              onClick={() => handleFormat()}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-extrabold flex items-center gap-2 shadow-sm transition-all active:scale-95 cursor-pointer"
            >
              <i className="fas fa-indent"></i> Format
            </button>

            <button
              onClick={handleMinify}
              className="px-3.5 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors active:scale-95 cursor-pointer"
            >
              <i className="fas fa-compress-alt"></i> Minify
            </button>

            <button
              onClick={() => handleAutoRepair(true)}
              className="px-3.5 py-2 bg-indigo-50 border border-indigo-200/70 hover:bg-indigo-100 text-indigo-700 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition-colors active:scale-95 cursor-pointer"
              title="Automatically fix single quotes, trailing commas, unquoted keys, comments & python booleans"
            >
              <i className="fas fa-magic"></i> Auto-Repair
            </button>

            <button
              onClick={() => handleSortKeys('asc')}
              className="px-3 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Sort all object keys alphabetically A-Z"
            >
              <i className="fas fa-sort-alpha-down"></i> Sort A-Z
            </button>
          </div>

          {/* Export & Reset Group */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleToggleEscape}
              className="px-3 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Toggle JSON string escaping / unescaping"
            >
              <i className="fas fa-quote-right"></i> Escape / Unescape
            </button>

            <button
              onClick={() => handleCopy(inputJson, 'Formatted JSON')}
              className="px-3.5 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors active:scale-95 cursor-pointer"
            >
              <i className="fas fa-copy"></i>
              <span>Copy</span>
            </button>

            <button
              onClick={() => handleDownload('json')}
              className="px-3.5 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors active:scale-95 cursor-pointer"
            >
              <i className="fas fa-download"></i>
              <span>Download</span>
            </button>

            <button
              onClick={() => {
                setInputJson('');
                setRepairedNotice(null);
              }}
              className="px-3 py-2 text-slate-400 hover:text-rose-600 rounded-xl text-xs font-bold transition-colors cursor-pointer"
              title="Clear editor contents"
            >
              <i className="fas fa-trash-alt"></i> Clear
            </button>
          </div>
        </div>

        {/* Feedback / Toast Notice */}
        {copyFeedback && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold px-3.5 py-2 rounded-xl flex items-center justify-between animate-fade-in-up">
            <div className="flex items-center gap-2">
              <i className="fas fa-check-circle text-emerald-600"></i>
              <span>{copyFeedback}</span>
            </div>
            <button onClick={() => setCopyFeedback(null)} className="text-emerald-500 hover:text-emerald-800">
              <i className="fas fa-times"></i>
            </button>
          </div>
        )}

        {repairedNotice && (
          <div className="bg-indigo-50 border border-indigo-200 text-indigo-900 text-xs font-bold px-3.5 py-2 rounded-xl flex items-center justify-between animate-fade-in-up">
            <div className="flex items-center gap-2">
              <i className="fas fa-sparkles text-indigo-600"></i>
              <span>{repairedNotice}</span>
            </div>
            <button onClick={() => setRepairedNotice(null)} className="text-indigo-500 hover:text-indigo-800">
              <i className="fas fa-times"></i>
            </button>
          </div>
        )}

        {/* Syntax Error Card */}
        {parseError && (
          <div className="bg-rose-50/70 border border-rose-200 rounded-2xl p-4 flex flex-col gap-2.5 text-left animate-fade-in-up">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2 text-rose-800 font-extrabold text-xs">
                <i className="fas fa-exclamation-circle text-sm text-rose-600"></i>
                <span>
                  Syntax Error at Line {parseError.line}, Column {parseError.column}
                </span>
              </div>
              <button
                onClick={() => handleAutoRepair(true)}
                className="px-3 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded-lg font-bold text-[11px] flex items-center gap-1.5 shadow-2xs cursor-pointer"
              >
                <i className="fas fa-magic"></i> Auto-Repair Error
              </button>
            </div>

            <p className="text-xs text-rose-950 font-mono font-medium bg-white/80 p-2 rounded-lg border border-rose-100">
              {parseError.message}
            </p>

            {parseError.suggestion && (
              <p className="text-xs text-rose-800 font-medium">
                💡 <span className="font-bold">Recommendation:</span> {parseError.suggestion}
              </p>
            )}

            {parseError.snippet && (
              <pre className="text-[11px] font-mono bg-slate-900 text-rose-300 p-3 rounded-xl overflow-x-auto leading-relaxed">
                {parseError.snippet}
              </pre>
            )}
          </div>
        )}
      </div>

      {/* 2. Navigation Tabs (Editor, Tree, TypeScript, YAML, CSV) */}
      <div className="flex items-center justify-between border-b border-slate-200/80 px-2">
        <div className="flex space-x-1 sm:space-x-2">
          {[
            { id: 'editor', label: 'Code Editor', icon: 'fa-code' },
            { id: 'tree', label: 'Interactive Tree', icon: 'fa-sitemap' },
            { id: 'typescript', label: 'TypeScript Interfaces', icon: 'fa-file-code' },
            { id: 'yaml', label: 'YAML', icon: 'fa-file-alt' },
            { id: 'csv', label: 'CSV Table', icon: 'fa-table' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as ActiveTab)}
              className={`px-4 py-2.5 text-xs font-extrabold rounded-t-2xl transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-white text-slate-900 border-t-2 border-l border-r border-slate-200/80 border-t-slate-900 shadow-2xs'
                  : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100/50'
              }`}
            >
              <i className={`fas ${tab.icon} text-xs`}></i>
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tree Search Bar */}
        {activeTab === 'tree' && (
          <div className="relative pb-2">
            <input
              type="text"
              placeholder="Search keys, values or path..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-white border border-slate-200 text-slate-800 text-xs font-semibold rounded-xl pl-8 pr-3 py-1.5 focus:outline-none focus:border-slate-400 w-48 sm:w-64"
            />
            <i className="fas fa-search absolute left-2.5 top-3 text-slate-400 text-xs"></i>
          </div>
        )}
      </div>

      {/* 3. Main Workspace Display Area */}
      <div className="bg-white border border-slate-200/80 rounded-3xl overflow-hidden shadow-sm min-h-[480px] flex flex-col">
        {/* Tab 1: Code Editor View */}
        {activeTab === 'editor' && (
          <div className="relative flex flex-1 overflow-hidden font-mono text-xs">
            {/* Line Numbers Gutter */}
            <div className="bg-slate-50 border-r border-slate-200/70 py-4 px-3 select-none text-right text-slate-400 font-bold min-w-[48px]">
              {Array.from({ length: Math.max(1, lineCount) }).map((_, i) => (
                <div
                  key={i}
                  className={`leading-relaxed ${
                    parseError && parseError.line === i + 1 ? 'text-rose-600 font-extrabold bg-rose-100 px-1 rounded' : ''
                  }`}
                >
                  {i + 1}
                </div>
              ))}
            </div>

            {/* Input Textarea with Syntax Focus */}
            <textarea
              ref={editorTextareaRef}
              value={inputJson}
              onChange={(e) => setInputJson(e.target.value)}
              placeholder="Paste or type JSON here..."
              spellCheck={false}
              className="flex-1 p-4 bg-white text-slate-900 font-mono text-xs leading-relaxed resize-none focus:outline-none border-none overflow-y-auto whitespace-pre no-scrollbar"
              style={{ minHeight: '480px' }}
            />
          </div>
        )}

        {/* Tab 2: Interactive Tree View */}
        {activeTab === 'tree' && (
          <div className="p-6 overflow-y-auto flex-1 text-left">
            {parsedData !== null && typeof parsedData === 'object' ? (
              <div className="space-y-1">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                    Root Node ({Array.isArray(parsedData) ? 'Array' : 'Object'})
                  </span>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setTreeExpanded({})}
                      className="text-[10px] font-bold text-slate-500 hover:text-slate-900 bg-slate-100 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                    >
                      Expand All
                    </button>
                    <button
                      onClick={() => {
                        const allCollapsed: Record<string, boolean> = {};
                        const collapse = (node: any, path: string) => {
                          allCollapsed[path] = false;
                          if (node && typeof node === 'object') {
                            if (Array.isArray(node)) {
                              node.forEach((item, idx) => collapse(item, `${path}[${idx}]`));
                            } else {
                              Object.keys(node).forEach((k) => collapse(node[k], `${path}.${k}`));
                            }
                          }
                        };
                        collapse(parsedData, '$');
                        setTreeExpanded(allCollapsed);
                      }}
                      className="text-[10px] font-bold text-slate-500 hover:text-slate-900 bg-slate-100 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                    >
                      Collapse All
                    </button>
                  </div>
                </div>
                {renderTreeNode('$', parsedData, '$', 0)}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-slate-400 space-y-3">
                <i className="fas fa-sitemap text-3xl"></i>
                <p className="text-sm font-bold">Valid JSON required to render interactive tree view.</p>
                <p className="text-xs">Fix syntax errors in the Code Editor tab to explore the hierarchical tree.</p>
              </div>
            )}
          </div>
        )}

        {/* Tab 3: TypeScript Interface Generator */}
        {activeTab === 'typescript' && (
          <div className="flex flex-col flex-1 p-6 text-left space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 font-display">TypeScript Type Definitions</h3>
                <p className="text-xs text-slate-400 font-medium">
                  Auto-inferred types and interfaces ready for direct production copy-paste.
                </p>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => handleCopy(generateTypeScript, 'TypeScript definitions')}
                  className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-2xs transition-colors cursor-pointer"
                >
                  <i className="fas fa-copy"></i> Copy Types
                </button>
                <button
                  onClick={() => handleDownload('ts')}
                  className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <i className="fas fa-download"></i> .d.ts
                </button>
              </div>
            </div>

            <pre className="bg-slate-950 text-emerald-400 p-5 rounded-2xl font-mono text-xs overflow-x-auto leading-relaxed shadow-inner flex-1 select-all">
              {generateTypeScript}
            </pre>
          </div>
        )}

        {/* Tab 4: YAML Converter */}
        {activeTab === 'yaml' && (
          <div className="flex flex-col flex-1 p-6 text-left space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 font-display">YAML Output</h3>
                <p className="text-xs text-slate-400 font-medium">Clean YAML data format converted from JSON.</p>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => handleCopy(generateYaml, 'YAML')}
                  className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-2xs transition-colors cursor-pointer"
                >
                  <i className="fas fa-copy"></i> Copy YAML
                </button>
                <button
                  onClick={() => handleDownload('yaml')}
                  className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <i className="fas fa-download"></i> .yaml
                </button>
              </div>
            </div>

            <pre className="bg-slate-900 text-amber-300 p-5 rounded-2xl font-mono text-xs overflow-x-auto leading-relaxed shadow-inner flex-1 select-all">
              {generateYaml}
            </pre>
          </div>
        )}

        {/* Tab 5: CSV Table Generator */}
        {activeTab === 'csv' && (
          <div className="flex flex-col flex-1 p-6 text-left space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 font-display">CSV Table Export</h3>
                <p className="text-xs text-slate-400 font-medium">Tabular spreadsheet format for arrays of objects.</p>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => handleCopy(generateCsv, 'CSV')}
                  className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-2xs transition-colors cursor-pointer"
                >
                  <i className="fas fa-copy"></i> Copy CSV
                </button>
                <button
                  onClick={() => handleDownload('csv')}
                  className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <i className="fas fa-download"></i> .csv
                </button>
              </div>
            </div>

            <pre className="bg-slate-900 text-sky-300 p-5 rounded-2xl font-mono text-xs overflow-x-auto leading-relaxed shadow-inner flex-1 select-all">
              {generateCsv}
            </pre>
          </div>
        )}
      </div>

      {/* 4. Live Telemetry & Document Statistics Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 text-left">
        <div className="bg-white border border-slate-200/70 p-3.5 rounded-2xl shadow-2xs">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">File Size</span>
          <p className="text-sm font-extrabold text-slate-800 mt-0.5">
            {stats.sizeBytes < 1024
              ? `${stats.sizeBytes} B`
              : `${(stats.sizeBytes / 1024).toFixed(2)} KB`}
          </p>
        </div>

        <div className="bg-white border border-slate-200/70 p-3.5 rounded-2xl shadow-2xs">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Lines / Chars</span>
          <p className="text-sm font-extrabold text-slate-800 mt-0.5">
            {stats.lines} / {stats.characters}
          </p>
        </div>

        <div className="bg-white border border-slate-200/70 p-3.5 rounded-2xl shadow-2xs">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Total Keys</span>
          <p className="text-sm font-extrabold text-slate-800 mt-0.5">{stats.totalKeys}</p>
        </div>

        <div className="bg-white border border-slate-200/70 p-3.5 rounded-2xl shadow-2xs">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Max Depth</span>
          <p className="text-sm font-extrabold text-slate-800 mt-0.5">{stats.maxDepth} levels</p>
        </div>

        <div className="bg-white border border-slate-200/70 p-3.5 rounded-2xl shadow-2xs">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Objects / Arrays</span>
          <p className="text-sm font-extrabold text-slate-800 mt-0.5">
            {stats.objectCount} / {stats.arrayCount}
          </p>
        </div>

        <div className="bg-white border border-slate-200/70 p-3.5 rounded-2xl shadow-2xs">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Primitives</span>
          <p className="text-xs font-bold text-slate-700 mt-1">
            <span className="text-emerald-600">{stats.stringCount} str</span> •{' '}
            <span className="text-indigo-600">{stats.numberCount} num</span> •{' '}
            <span className="text-amber-600">{stats.booleanCount} bool</span>
          </p>
        </div>
      </div>

      {/* 5. 100% Client-Side Privacy Guarantee Banner */}
      <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-4 flex items-center justify-between text-left">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-sm">
            <i className="fas fa-shield-alt"></i>
          </div>
          <div>
            <h4 className="text-xs font-extrabold text-slate-800">100% Client-Side In-Browser Execution</h4>
            <p className="text-[11px] text-slate-500 font-medium">
              Your JSON payloads never leave your computer. Processing runs entirely in your local JavaScript environment.
            </p>
          </div>
        </div>
        <div className="hidden sm:flex items-center text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
          <i className="fas fa-lock text-slate-500 mr-1.5"></i> Zero Telemetry
        </div>
      </div>
    </div>
  );
}
