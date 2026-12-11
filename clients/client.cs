using System;
using System.Net.Http;
using System.Net.Http.Json;
using System.Text.Json;

var host = Environment.GetEnvironmentVariable("OLLAMA_HOST") ?? "http://localhost:11434";
var model = Environment.GetEnvironmentVariable("OLLAMA_MODEL") ?? "qwen3:32b";

using var client = new HttpClient { Timeout = TimeSpan.FromSeconds(60) };

var payload = new {
    model = model,
    messages = new[] { new { role = "user", content = "Explain Shahnameh in one sentence." } },
    stream = false
};

try {
    var response = await client.PostAsJsonAsync($"{host}/v1/chat/completions", payload);
    response.EnsureSuccessStatusCode();
    var jsonString = await response.Content.ReadAsStringAsync();
    
    using var doc = JsonDocument.Parse(jsonString);
    var reply = doc.RootElement.GetProperty("choices")[0].GetProperty("message").GetProperty("content").GetString();
    
    Console.WriteLine($"🟣 C# (.NET 10) received:\n{reply}\n");
} catch (Exception ex) {
    Console.WriteLine($"❌ C# Error: {ex.Message}");
}
