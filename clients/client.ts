import { config } from "./config";

// Polyfill so TypeScript knows about process.argv & process.stdout
declare const process: {
  argv: string[];
  exit: (code?: number) => never;
  stdout: { write: (str: string) => boolean };
};

export interface StreamChunk {
  choices?: Array<{
    delta?: {
      content?: string;
    };
  }>;
}

/**
 * Streams tokens in real-time from local Ollama instance using centralized config.
 */
export async function* streamCompletion(
  prompt: string,
  model = config.defaultModel
): AsyncGenerator<string, void, unknown> {
  const res = await fetch(`${config.ollamaHost}/v1/chat/completions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model,
      messages: [{ role: "user", content: prompt }],
      stream: true,
    }),
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Ollama HTTP ${res.status}: ${errorText}`);
  }

  const reader = res.body?.getReader();
  if (!reader) throw new Error("Response body is not readable");

  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() || "";

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed === "data: [DONE]") continue;

      if (trimmed.startsWith("data: ")) {
        try {
          const json: StreamChunk = JSON.parse(trimmed.slice(6));
          const text = json.choices?.[0]?.delta?.content || "";
          if (text) yield text;
        } catch {
          // Skip incomplete JSON chunks
        }
      }
    }
  }
}

// ================= CLI EXECUTION =================
async function main() {
  const cliArgs = typeof process !== "undefined" ? process.argv.slice(2).join(" ").trim() : "";
  const prompt = cliArgs || "Explain the Persian epic Shahnameh in one clear sentence.";

  console.log(`\n🧠 Model: ${config.defaultModel}`);
  console.log(`📡 Prompt: "${prompt}"\n`);
  process.stdout.write("💬 Response: ");

  try {
    for await (const token of streamCompletion(prompt)) {
      process.stdout.write(token);
    }
    console.log("\n");
  } catch (err: unknown) {
    console.error("\n❌ Error:", err instanceof Error ? err.message : err);
    process.exit(1);
  }
}

main();
