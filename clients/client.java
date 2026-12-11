import java.net.URI;
import java.net.http.*;
import java.time.Duration;

public class Client {
    public static void main(String[] args) {
        String host = System.getenv().getOrDefault("OLLAMA_HOST", "http://localhost:11434");
        String model = System.getenv().getOrDefault("OLLAMA_MODEL", "qwen3:32b");

        String payload = """
            {
              "model": "%s",
              "messages": [{"role": "user", "content": "Explain Shahnameh in one sentence."}],
              "stream": false
            }
            """.formatted(model);

        try {
            HttpClient client = HttpClient.newBuilder()
                .connectTimeout(Duration.ofSeconds(60))
                .build();

            HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(host + "/v1/chat/completions"))
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(payload))
                .build();

            HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
            System.out.println("☕ Java received:\n" + response.body() + "\n");
        } catch (Exception e) {
            System.err.println("❌ Java Error: " + e.getMessage());
        }
    }
}
