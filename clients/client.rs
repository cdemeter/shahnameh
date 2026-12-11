// In Cargo.toml:
// [dependencies]
// reqwest = { version = "0.12", features = ["blocking", "json"] }
// serde_json = "1.0"

use std::env;

fn main() -> Result<(), Box<dyn std.error::Error>> {
    let host = env::var("OLLAMA_HOST").unwrap_or_else(|_| "http://localhost:11434".to_string());
    let model = env::var("OLLAMA_MODEL").unwrap_or_else(|_| "qwen3:32b".to_string());

    let client = reqwest::blocking::Client::builder()
        .timeout(std::time::Duration::from_secs(60))
        .build()?;

    let payload = serde_json::json!({
        "model": model,
        "messages": [{"role": "user", "content": "Explain Shahnameh in one sentence."}],
        "stream": false
    });

    let res = client.post(format!("{}/v1/chat/completions", host))
        .json(&payload)
        .send()?
        .json::<serde_json::Value>()?;

    if let Some(content) = res["choices"][0]["message"]["content"].as_str() {
        println!("🦀 Rust received:\n{}\n", content);
    }

    Ok(())
}
