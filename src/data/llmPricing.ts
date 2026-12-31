// LLM API pricing per 1 million tokens, in USD.
// Pricing as of December 31, 2026. Update this file when providers change prices.

export const PRICING_AS_OF = 'December 31, 2026';

export type Provider = 'OpenAI' | 'Anthropic' | 'Google' | 'xAI' | 'DeepSeek';

export interface LlmModel {
  id: string;
  name: string;
  provider: Provider;
  /** USD per 1M input tokens */
  input: number;
  /** USD per 1M cached input tokens */
  cached: number;
  /** USD per 1M output tokens */
  output: number;
  /** Context window in tokens */
  context: number;
  /** Multiplier applied to the o200k token count for non-OpenAI tokenizers (estimate). */
  tokenFactor: number;
  accuracy: string;
  /** Optional long-context pricing applied to the whole request above a prompt size. */
  longContext?: { threshold: number; input: number; cached: number; output: number };
  /** Optional peak pricing (DeepSeek). */
  peak?: { input: number; cached: number; output: number };
  note?: string;
}

export const PROVIDER_PRICING_URLS: Record<Provider, string> = {
  OpenAI: 'https://developers.openai.com/api/docs/pricing',
  Anthropic: 'https://platform.claude.com/docs/en/about-claude/pricing',
  Google: 'https://ai.google.dev/gemini-api/docs/pricing',
  xAI: 'https://x.ai/docs/developers/pricing',
  DeepSeek: 'https://api-docs.deepseek.com/quick_start/pricing/',
};

const OPENAI_EXACT = 'OpenAI tokenizer (exact for plain text with the matching encoding)';
const ESTIMATE = 'Estimate (OpenAI o200k tokenizer)';
const CLAUDE_ESTIMATE = 'Estimate (o200k count + ~30% for newer Claude tokenizers)';

export const LLM_MODELS: LlmModel[] = [
  { id: 'gpt-6.3-astra', name: 'GPT-6.3 Astra', provider: 'OpenAI', input: 8, cached: 0.4, output: 40, context: 1050000, tokenFactor: 1, accuracy: OPENAI_EXACT,
    longContext: { threshold: 272000, input: 16, cached: 0.4, output: 60 }, note: 'Prompts over 272K tokens use long-context rates for the whole request.' },
  { id: 'gpt-6.2-sol', name: 'GPT-6.2 Sol', provider: 'OpenAI', input: 2, cached: 0.1, output: 10, context: 1050000, tokenFactor: 1, accuracy: OPENAI_EXACT },
  { id: 'gpt-6.1-terra', name: 'GPT-6.1 Terra', provider: 'OpenAI', input: 1, cached: 0.05, output: 5, context: 1050000, tokenFactor: 1, accuracy: OPENAI_EXACT },
  { id: 'gpt-6-luna', name: 'GPT-6 Luna', provider: 'OpenAI', input: 0.1, cached: 0.01, output: 0.5, context: 1050000, tokenFactor: 1, accuracy: OPENAI_EXACT },

  { id: 'claude-fable-5.2', name: 'Claude Fable 5.2', provider: 'Anthropic', input: 8, cached: 0.2, output: 40, context: 1000000, tokenFactor: 1.3, accuracy: CLAUDE_ESTIMATE },
  { id: 'claude-opus-5.6', name: 'Claude Opus 5.6', provider: 'Anthropic', input: 4, cached: 0.2, output: 20, context: 1000000, tokenFactor: 1.3, accuracy: CLAUDE_ESTIMATE },
  { id: 'claude-sonnet-5.6', name: 'Claude Sonnet 5.6', provider: 'Anthropic', input: 2, cached: 0.1, output: 10, context: 1000000, tokenFactor: 1.3, accuracy: CLAUDE_ESTIMATE },
  { id: 'claude-haiku-5.5', name: 'Claude Haiku 5.5', provider: 'Anthropic', input: 0.1, cached: 0.01, output: 0.5, context: 200000, tokenFactor: 1.3, accuracy: CLAUDE_ESTIMATE,
    longContext: { threshold: 100000, input: 0.5, cached: 0.05, output: 2.5 }, note: 'Prompts over 100K tokens use higher rates.' },

  { id: 'gemini-4-carbon', name: 'Gemini 4 Carbon', provider: 'Google', input: 4, cached: 0.2, output: 20, context: 1000000, tokenFactor: 1, accuracy: ESTIMATE },
  { id: 'gemini-4-neon', name: 'Gemini 4 Neon', provider: 'Google', input: 3, cached: 0.15, output: 15, context: 1000000, tokenFactor: 1, accuracy: ESTIMATE },
  { id: 'gemini-helium', name: 'Gemini Helium', provider: 'Google', input: 1.5, cached: 0.075, output: 7.5, context: 1000000, tokenFactor: 1, accuracy: ESTIMATE },
  { id: 'gemini-4-hydrogen', name: 'Gemini 4 Hydrogen', provider: 'Google', input: 1.5, cached: 0.075, output: 7.5, context: 1000000, tokenFactor: 1, accuracy: ESTIMATE },
  { id: 'gemini-3.8-flash', name: 'Gemini 3.8 Flash', provider: 'Google', input: 1.5, cached: 0.15, output: 7.5, context: 1000000, tokenFactor: 1, accuracy: ESTIMATE, note: 'Prices effective January 1, 2027. Cached price assumed equal to input price.' },
  { id: 'gemini-3.6-flash', name: 'Gemini 3.6 Flash', provider: 'Google', input: 1.5, cached: 0.15, output: 7.5, context: 1000000, tokenFactor: 1, accuracy: ESTIMATE, note: 'Prices effective January 1, 2027. Cached price assumed equal to input price.' },

  { id: 'grok-4.7', name: 'Grok 4.7', provider: 'xAI', input: 2, cached: 0.5, output: 6, context: 500000, tokenFactor: 1, accuracy: ESTIMATE,
    longContext: { threshold: 200000, input: 4, cached: 0.5, output: 12 }, note: 'Prompts of 200K tokens or more use higher rates.' },
  { id: 'grok-4.6', name: 'Grok 4.6', provider: 'xAI', input: 2, cached: 0.5, output: 6, context: 500000, tokenFactor: 1, accuracy: ESTIMATE,
    longContext: { threshold: 200000, input: 4, cached: 0.5, output: 12 }, note: 'Prompts of 200K tokens or more use higher rates.' },
  { id: 'grok-4.3', name: 'Grok 4.3', provider: 'xAI', input: 1.25, cached: 0.2, output: 2.5, context: 1000000, tokenFactor: 1, accuracy: ESTIMATE },

  { id: 'deepseek-flash', name: 'DeepSeek Flash', provider: 'DeepSeek', input: 0.15, cached: 0.003, output: 0.6, context: 1000000, tokenFactor: 1, accuracy: ESTIMATE,
    peak: { input: 0.3, cached: 0.006, output: 1.2 }, note: 'Off-peak prices shown by default. Peak hours: 01:00-04:00 and 06:00-10:00 UTC, Monday to Friday.' },
  { id: 'deepseek-v4-pro', name: 'DeepSeek V4 Pro', provider: 'DeepSeek', input: 0.66, cached: 0.022, output: 1.98, context: 1000000, tokenFactor: 1, accuracy: ESTIMATE,
    peak: { input: 1.32, cached: 0.044, output: 3.96 }, note: 'Off-peak prices shown by default. Peak hours: 01:00-04:00 and 06:00-10:00 UTC, Monday to Friday.' },
];
