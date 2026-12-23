/**
 * chat/config.js — Configuration for the AI chat widget
 *
 * The live site uses 'proxy': the browser posts the conversation to
 * /api/chat, a Netlify Function (netlify/functions/chat.mjs) that asks Groq
 * with the facts in knowledge.js. If that call fails (no key set yet, Groq
 * down, or opening the site locally without Netlify), the widget quietly
 * falls back to the keyword answers in api.js.
 */

export const CHAT_CONFIG = {
  // Strategy:
  //   'proxy'    — POST messages to the Netlify Function at proxyEndpoint
  //                (used on the live site; keeps the Groq key off the client)
  //   'direct'   — Call Anthropic API directly from the browser using
  //                CLAUDE_API_KEY (for local testing only — never commit a real
  //                key to a public repo)
  //   'fallback' — Skip the API entirely and use rule-based local responses
  mode: 'proxy',

  // Used when mode === 'proxy'. Accepts POST { messages: [...] } and returns
  // { reply: '...' }. See netlify/functions/chat.mjs.
  proxyEndpoint: '/api/chat',

  // Give up on the proxy after this long and use the keyword answers instead
  proxyTimeoutMs: 20000,

  // Used when mode === 'direct'. Get a key from https://console.anthropic.com.
  // WARNING: anyone viewing the page source can copy this key.
  claudeApiKey: '',

  // Model for 'direct' mode only (the proxy picks its Groq model itself)
  model: 'claude-haiku-4-5-20251001',

  // Max tokens per reply in 'direct' mode
  maxTokens: 600,

  // Cap conversation history (keep last N messages) to control token usage
  historyLimit: 16,
};
