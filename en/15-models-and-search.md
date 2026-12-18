# Models and search

> Model types, providers and configuration tips

**In the app**: Settings →`models`

## Model types

- KnowledgeQA (chat), Embedding, Rerank, VLLM/multimodal (image understanding) and ASR (speech to text).

## Providers

- OpenAI, Azure OpenAI, Anthropic, DeepSeek, Qwen, Zhipu, Hunyuan, Doubao, Gemini, MiniMax, NVIDIA, Novita, SiliconFlow, OpenRouter, Requesty, LiteLLM and Ollama.
- Web search supports DuckDuckGo, Bing, Google, Tavily, Baidu, Ollama, SearXNG, Keenable, Zhipu, Exa, Metaso and more.

## Configuration tips

- Provide the base URL, API key and provider; embedding models also need a dimension and truncation limit.
- The model debugger compares prompts and parameters to diagnose answer quality.
- Built-in models are declared in YAML; saving one in the UI makes it runtime-managed.
- Set sensible thinking modes and call timeouts so long agent runs are not cut short.

---

## Detailed steps: configure chat and embedding models

1. Settings → Models → Add model.
2. Model types: KnowledgeQA (chat), Embedding, Rerank, VLLM / multimodal (vision) and ASR (speech to text).
3. Providers include OpenAI, Azure OpenAI, Anthropic, DeepSeek, Qwen, Zhipu, Hunyuan, Doubao, Gemini, MiniMax, NVIDIA, Novita, SiliconFlow, OpenRouter, Requesty, LiteLLM, Ollama and more.
4. Fill in base URL, API key and model name; embedding models also need the vector dimension and truncation limit.
5. Save and Test; use the model debugger to compare prompts and parameters.
6. Built-in models are declared in YAML; saving one in the UI makes it runtime-managed, and built-in credentials stay visible only to system administrators.

## Web search

- Supports DuckDuckGo, Bing, Google, Tavily, Baidu, Ollama, SearXNG, Keenable, Zhipu, Exa, Metaso and more.
- An agent without its own provider falls back to the workspace default provider.

---

> This page is generated from the in-app user guide (`fe-master/src/views/help/helpContent.ts`) and stays in sync with the help centre inside the product.
