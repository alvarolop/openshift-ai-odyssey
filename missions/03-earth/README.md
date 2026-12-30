# 🌍 Mission 3 · Earth: AI inference, on CPU or GPU

> [!NOTE]
> **Did you know?** Earth is the densest planet in the solar system and the only one not named after a Greek or Roman deity. "Earth" comes from Old English and Germanic roots meaning simply "the ground." It is also, so far, the only confirmed address for intelligence in the universe — though this cluster is working on that.

## Why it matters

A model is worth nothing until an application can call it. This is where every customer conversation gets concrete: which model, on which hardware, at what cost. Earth is the planet with land and sea, and you can live on both: small models run on plain CPUs, large ones need a GPU. Knowing when each one is enough is the skill you take from here.

**Before you launch:** Mercury is done (OpenShift AI works). You need Venus only for the GPU half. Without a GPU, do the CPU half and move on.

## What you should be able to explain

- What KServe does, and what the serving runtime does
- When you would choose vLLM, OpenVINO or MLServer
- Which models make sense on a CPU, and what makes you move to a GPU
- What decides whether a model fits in a GPU: weights, precision, context length and KV cache
- What time to first token and inter-token latency tell you about the user experience
- Where the model files can live: OCI image (ModelCar), S3, PVC or Hugging Face

## Your challenge

Flying solo? Start with your own crew, then try the other one.

### Platform crew ⚙️

1. Find the serving runtimes that the platform installs. Which ones work without a GPU?
2. Offer the app crew two hardware profiles: one for CPU and one for GPU.
3. Decide how the model is exposed and who can call it. Show that a call without a token is rejected.

### App crew 💻

1. Deploy a small model on **CPU** and call it through its OpenAI-compatible API.
2. Deploy a model on **GPU**. Name it `earth-model` in the project `mission-control`: later missions reuse it. No GPU? Give that name to the CPU one.
3. Send the same prompt to both and compare the time to first token and the tokens per second.

### Together 🤝

Agree on an answer for this customer: *"We have no GPUs yet. What can we do today, and when do we have to buy one?"*

## 🆘 Houston, we have a problem

| Symptom | Where to look first |
|---------|---------------------|
| The model pod stays `Pending` | Its events: not enough CPU, memory or GPU, or a Kueue queue that has not admitted it |
| The pod starts and then dies with an out-of-memory error | The vLLM log. Weights and KV cache must both fit: try a shorter context length or a quantized model |
| The pod takes a very long time to become ready | Whether it is downloading the model, pulling a large image or loading weights. Each one has a different fix |
| The API answers `401` or `403` | The token, and whether its service account may call this model |
| The API answers `404` for a model that is running | The `model` field of the request: it must match a name listed by `/v1/models` |

**Simulator:** raise the maximum context length until the model no longer starts. Find the line in the log that tells you how much would have fitted. No GPU? Call the model with a wrong name and explain the error.

## Star charts

| Read | To learn |
|------|----------|
| [Deploy models on the model serving platform](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/deploy-deploy_models_on_model_serving_platform) | How KServe serves a model, and canary rollouts |
| [Model serving runtime selection](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/deploy-model_serving_runtime_selection) | How a runtime is chosen, and what each one supports |
| [Configure vLLM runtime arguments](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/optimize-vllm_configuration) | Latency, throughput and memory settings |
| [alvarolop/rhoai-serving](https://github.com/alvarolop/rhoai-serving) | Working examples to copy from |

Good first models in `rhoai-serving`: [Granite 3.3 2B](https://github.com/alvarolop/rhoai-serving/blob/main/chart/values-granite-3-3-2b-instruct.yaml) (CPU), [DistilBERT](https://github.com/alvarolop/rhoai-serving/blob/main/chart/values-distilbert.yaml) (CPU, predictive) and [Qwen3 8B](https://github.com/alvarolop/rhoai-serving/blob/main/chart/values-qwen3-8b-fp8-dynamic.yaml) (one GPU).

## Done when

- [ ] A model on CPU answers a chat request
- [ ] A model on GPU answers the same request *(skip without a GPU)*
- [ ] You have both sets of numbers side by side, and can explain the difference
- [ ] You can answer the customer question in two minutes, without notes

**Next:** 🌙 [Moon](../03a-moon/README.md) *(optional)* or 🔴 [Mars](../04-mars/README.md).
