% Shahnameh MATLAB / GNU Octave Client
host = getenv('OLLAMA_HOST');
if isempty(host)
    host = 'http://localhost:11434';
end

model = getenv('OLLAMA_MODEL');
if isempty(model)
    model = 'qwen3:32b';
end

url = [host, '/v1/chat/completions'];
options = weboptions('MediaType', 'application/json', 'Timeout', 60);

payload = struct('model', model, ...
                 'messages', {{struct('role', 'user', 'content', 'Explain Shahnameh in one sentence.')}}, ...
                 'stream', false);

try
    response = webwrite(url, payload, options);
    fprintf('📊 MATLAB / Octave received:\n%s\n\n', response.choices.message.content);
catch ME
    fprintf('❌ Error: %s\n', ME.message);
end
