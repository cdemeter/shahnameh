package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
	"time"
)

type ChatRequest struct {
	Model    string              `json:"model"`
	Messages []map[string]string `json:"messages"`
	Stream   bool                `json:"stream"`
}

type ChatResponse struct {
	Choices []struct {
		Message struct {
			Content string `json:"content"`
		} `json:"message"`
	} `json:"choices"`
}

func main() {
	host := os.Getenv("OLLAMA_HOST")
	if host == "" {
		host = "http://localhost:11434"
	}
	model := os.Getenv("OLLAMA_MODEL")
	if model == "" {
		model = "qwen3:32b"
	}

	reqBody, _ := json.Marshal(ChatRequest{
		Model:    model,
		Messages: []map[string]string{{"role": "user", "content": "Explain Shahnameh in one sentence."}},
		Stream:   false,
	})

	client := &http.Client{Timeout: 60 * time.Second}
	resp, err := client.Post(host+"/v1/chat/completions", "application/json", bytes.NewBuffer(reqBody))
	if err != nil {
		fmt.Printf("❌ Go Error: %v\n", err)
		return
	}
	defer resp.Body.Close()

	bodyBytes, _ := io.ReadAll(resp.Body)
	var chatResp ChatResponse
	json.Unmarshal(bodyBytes, &chatResp)

	if len(chatResp.Choices) > 0 {
		fmt.Printf("🦫 Go received:\n%s\n\n", chatResp.Choices[0].Message.Content)
	}
}
