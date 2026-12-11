require 'net/http'
require 'json'
require 'uri'

host = ENV['OLLAMA_HOST'] || 'http://localhost:11434'
model = ENV['OLLAMA_MODEL'] || 'qwen3:32b'

uri = URI("#{host}/v1/chat/completions")
req = Net::HTTP::Post.new(uri, 'Content-Type' => 'application/json')
req.body = {
  model: model,
  messages: [{ role: 'user', content: 'Explain Shahnameh in one sentence.' }],
  stream: false
}.to_json

begin
  res = Net::HTTP.start(uri.hostname, uri.port, read_timeout: 60) { |http| http.request(req) }
  data = JSON.parse(res.body)
  puts "💎 Ruby received:\n#{data['choices'][0]['message']['content']}\n\n"
rescue => e
  puts "❌ Ruby Error: #{e}"
end
