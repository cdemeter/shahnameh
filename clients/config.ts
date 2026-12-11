// Polyfill so TypeScript knows about process without npm packages
declare const process: { env: Record<string, string | undefined> };

export interface AppConfig {
  ollamaHost: string;
  defaultModel: string;
  timeoutMs: number;
}

function parseConfig(): AppConfig {
  const env = typeof process !== "undefined" ? process.env : {};
  const rawHost = env.OLLAMA_HOST || "http://localhost:11434";
  const ollamaHost = rawHost.replace(/\/+$/, "");

  const defaultModel = env.OLLAMA_MODEL || "qwen3:32b";
  const timeoutMs = parseInt(env.TIMEOUT_MS || "60000", 10);

  return {
    ollamaHost,
    defaultModel,
    timeoutMs,
  };
}

export const config = parseConfig();