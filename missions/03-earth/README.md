# 🌍 Mission 3 · Earth: AI inference, on CPU or GPU

> [!NOTE]
> **Did you know?** In 2020, the ɸ-sat-1 satellite carried [an AI chip to filter out cloudy photos](https://www.esa.int/articles/artificial-intelligence-for-earth-observation) and send only the useful ones to Earth.

## Why it matters

A model is worth nothing until an application can call it. Small models run well on a normal CPU, and large ones need a GPU. Here you serve your first model, call it from an application, and learn when each type of hardware is enough.

**Before you launch:** Mercury is done (OpenShift AI works). You need Venus only for the GPU half. Without a GPU, do the CPU half and move on.

## What you should be able to explain

- What KServe does, and what the serving runtime does
- When you would choose vLLM, OpenVINO or MLServer
- Which models make sense on a CPU, and what makes you move to a GPU
- What decides whether a model fits in a GPU: weights, precision, context length and KV cache
- What time to first token and inter-token latency tell you about the user experience
- Where the model files can live: OCI image (ModelCar), S3, PVC or Hugging Face

## Your challenge

### ⚙️ Platform crew leads

1. **Explore the serving runtimes.** See which ones are installed, and which work without a GPU.
2. **Offer two hardware profiles.** One for CPU and one for GPU, ready for the app crew.
3. **Protect the model.** Decide who can call it. A call without a token must fail.

### 💻 App crew helps

1. **Deploy and call a model.** Start with a small one on CPU, then try a GPU if you have it.
2. **Compare the two.** Send the same prompt to both. Which one starts to answer first?

**Going further:** keep one of the models running, for example as `earth-model` in the project `mission-control`. Later missions need a model to call.

### Together 🤝

Agree on an answer for this customer: *"We have no GPUs yet. What can we do today, and when do we have to buy one?"*

## 🧭 Not sure where to start?

Try it on your own first. If you are stuck or short of time, these hints name the objects to look for. The documentation tells you the rest.

1. **Find the runtimes.** In the dashboard: **Settings** > **Model resources and operations** > **Serving runtimes**. The names already tell you the hardware.
2. **Create the profiles.** It is the same page as on Venus. The CPU profile only asks for CPU and memory.
3. **Deploy the model.** Open your project and deploy one of the small models listed in the star charts. Then look at the `InferenceService` that appears: that is the object KServe works with.
4. **Ask for a token.** The deployment form has an option to require one. Call the model with and without it.
5. **Call it.** Use `curl` against `/v1/chat/completions`. Add `"stream": true` to see when the first word arrives.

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
