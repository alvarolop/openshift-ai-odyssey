# 🌍 Mission 3 · Earth: AI inference, on CPU or GPU

> [!NOTE]
> **Did you know?** In 2020, the ɸ-sat-1 satellite carried [an AI chip to filter out cloudy photos](https://www.esa.int/articles/artificial-intelligence-for-earth-observation) and send only the useful ones to Earth.

## Why it matters

Launch your first model: Ministral, made in Europe and ready for orbit. Like a space station, it stays up there and other missions dock to it.

A model is worth nothing until an application can call it. Small models can run on a normal CPU, and large ones need a GPU. Ministral 3 3B weighs 5.4 GB, so it fits well in one NVIDIA L4 (24 GB).

**Before you launch:** Mercury is done (OpenShift AI works). You need Venus only for the GPU half. Without a GPU, launch a small model on CPU and move on. The chat needs OpenShift GitOps (Argo CD): if you do not have it, install its operator first.

## What you should be able to explain

- What KServe does, and what the serving runtime does
- When you would choose vLLM, OpenVINO or MLServer
- Which models make sense on a CPU, and what makes you move to a GPU
- What decides whether a model fits in a GPU: weights, precision, context length and KV cache
- What time to first token and inter-token latency tell you about the user experience
- Where the model files can live: OCI image (ModelCar), S3, PVC or Hugging Face

## Your challenge

### ⚙️ Platform crew leads

1. **Prepare the gateway.** Every request to a model comes in through this door, and nobody enters without a token.
2. **Offer two hardware profiles.** One for CPU and the GPU one from Venus.
3. **Deploy the first model.** Launch Ministral 3 3B as `earth-model`, and leave it in orbit: later missions need it.

### 💻 App crew helps

1. **Get access to the model.** It is locked. Give permission to a service account, and call the model with `curl`.
2. **Chat with the model.** Deploy Open WebUI with Argo CD, using the address and your token. Then open it and say hello.

**Extended mission: Compare CPU and GPU.** Send the same prompt to a small model on each. Which one starts to answer first?

### Together 🤝

Agree on an answer for this customer: *"We have no GPUs yet. What can we do today, and when do we have to buy one?"*

## 🧭 Not sure where to start?

Try it on your own first. If you are stuck or short of time, these hints name the objects to look for. The documentation tells you the rest.

1. **Create the gateway.** You need a `GatewayClass` and a `Gateway` called `openshift-ai-inference`, in `openshift-ingress`. For the tokens, install Red Hat Connectivity Link and create a `Kuadrant`. `rhoai-gitops` does all this for you.
2. **Create the profiles.** It is the same page as on Venus. The CPU profile only asks for CPU and memory: allow at least 16 GiB.
3. **Deploy the model.** In the project `mission-control`, choose the method *LLM inference service* and copy the values from below. You do not have to create a runtime: OpenShift AI brings it. Then look at the `LLMInferenceService` that appears.
4. **Get access.** Create a `ServiceAccount`, a `Role` that can `get` this `LLMInferenceService`, and a `RoleBinding` between them. `oc create token` gives you the token. From the terminal of your workbench, use `curl` against `/v1/chat/completions`, without the token and with it.
5. **Open the chat.** `rhoai-gitops` has an [Argo CD application for Open WebUI](https://github.com/alvarolop/rhoai-gitops#open-webui): set `OPENAI_API_URL` to the address of the model, ending in `/v1`, and `OPENAI_API_KEY` to your token. Then open its route. The platform crew may have to apply it.

> [!CAUTION]
> This Open WebUI has no login: whoever has its link can use your model. Delete it when you finish.

| For `earth-model` | On GPU: Ministral 3 3B | No GPU? Granite 3.3 2B |
|---|---|---|
| **Location (URI)** | `oci://registry.redhat.io/rhai/modelcar-ministral-3-3b-instruct-2512:3.0` | `oci://quay.io/redhat-ai-services/modelcar-catalog:granite-3.3-2b-instruct` |
| **Runtime** | The default one | *vLLM CPU (x86)* |
| **Arguments** | `--tokenizer-mode=mistral`<br>`--config-format=mistral`<br>`--load-format=mistral`<br>`--max-model-len=32768` | `--max-model-len=32768` |
| **Variables** | None | `VLLM_CPU_KVCACHE_SPACE=8` |

## 🆘 Houston, we have a problem

| Symptom | Where to look first |
|---------|---------------------|
| The form says *No Gateways found*, or the model stays in `HTTPRoutesNotReady` | The gateway must accept your project. The one of `rhoai-gitops` only accepts namespaces with the label `rhoai-serving/model` |
| The model pod stays `Pending` with `Insufficient nvidia.com/gpu` | The workbench from Venus may still have the only GPU. Stop it |
| The model pod starts and then dies | The vLLM log. Ministral accepts 256K tokens of context, and that needs more memory than an L4 has: check `--max-model-len` |
| ⚠️ `curl` without a token answers `200` | The status of `Kuadrant`. If it says `MissingDependency`, Connectivity Link started too soon and protects nothing: restart its operator pod |
| `curl` with a token answers `401` or `403` | An expired token (`oc create token` has the option `--duration`), or a `Role` with another model name in `resourceNames` |
| `curl` cannot find the address, or does not trust the certificate | The gateway of `rhoai-gitops` only works inside the cluster, with a certificate of the cluster. Use the terminal of the workbench, and `--cacert` with the `service-ca.crt` of its service account |
| `curl` answers `404`, but the model is running | The `model` field of the request: it must match a name listed by `/v1/models` |
| Open WebUI opens, but its list of models is empty | The address must end in `/v1`, and the token must still be valid |

**Simulator:** raise the maximum context length until the model no longer starts. Find the line in the log that tells you how much would have fitted. No GPU? Call the model with a wrong name and explain the error.

## Star charts

| Read | To learn |
|------|----------|
| [Deploy a first model, with or without a GPU](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/get_started-t_hhd_get_your_first_model_running) | The same deployment, step by step in the dashboard |
| [Gateway for llm-d](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/deploy-gateway_discovery_for_llmd) and [access to a model](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/secure-configure_llminferenceservice_authentication) | How requests come in, and who may send them |
| [Model serving runtime selection](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/deploy-model_serving_runtime_selection) | How a runtime is chosen, and what each one supports |
| [Configure vLLM runtime arguments](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/optimize-vllm_configuration) | Latency, throughput and memory settings |
| [Validated model matrix](https://docs.redhat.com/en/documentation/red_hat_ai_inference/3.6/plan-model_support_matrix) | Size, address and tested GPUs of Ministral and the rest |
| [alvarolop/rhoai-serving](https://github.com/alvarolop/rhoai-serving) | Working examples to copy from |

## Done when

- [ ] `earth-model` is running in the project `mission-control`, and answers a chat request
- [ ] A call without a token fails, and you can explain who may call the model
- [ ] You chatted with the model in Open WebUI
- [ ] *(Extended mission)* You compared CPU and GPU, and can explain the difference
- [ ] You can answer the customer question in two minutes, without notes

**Next:** 🌙 [Moon](../03a-moon/README.md) *(optional)* or 🔴 [Mars](../04-mars/README.md).
