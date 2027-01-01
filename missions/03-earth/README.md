# 🌍 Mission 3 · Earth: AI inference, on CPU or GPU

> [!NOTE]
> **Did you know?** In 2020, the ɸ-sat-1 satellite carried [an AI chip to filter out cloudy photos](https://www.esa.int/articles/artificial-intelligence-for-earth-observation) and send only the useful ones to Earth.

## Why it matters

Launch your first model: Ministral, made in Europe and ready for orbit. Like a space station, it stays up there and other missions dock to it.

A model is worth nothing until an application can call it. Small models can run on a normal CPU, and large ones need a GPU. Ministral 3 3B weighs 5.4 GB, so it fits well in one NVIDIA L4 (24 GB).

**Before you launch:** Mercury is done (OpenShift AI works). You need Venus only for the GPU half: turn its GPU node on again, and off when you stop for the day. Without a GPU, launch a small model on CPU and move on. The chat needs OpenShift GitOps (Argo CD): if you do not have it, install its operator first.

## What you should be able to explain

- What KServe does, and what the serving runtime does
- The difference between `InferenceService` and `LLMInferenceService`
- When you would choose vLLM, OpenVINO or MLServer
- Which models make sense on a CPU, and what makes you move to a GPU
- What decides whether a model fits in a GPU: weights, precision, context length and KV cache
- What time to first token and inter-token latency tell you about the user experience
- Where the model files can live: OCI image (ModelCar), S3, PVC or Hugging Face

## Your challenge

### ⚙️ Platform crew leads

1. **Offer two hardware profiles.** One for CPU and the GPU one from Venus.
2. **Deploy the first model.** Launch Ministral 3 3B as `earth-model`, and leave it in orbit: later missions need it.

### 💻 App crew helps

1. **Call the model.** Use `curl` from inside the cluster. Nobody asks who you are: why is that a problem?
2. **Chat with the model.** Deploy Open WebUI with Argo CD, using the address of the model. Then open it and say hello.

**Extended mission: Compare CPU and GPU.** Send the same prompt to a small model on each. Which one starts to answer first?

### Together 🤝

Agree on an answer for this customer: *"We have no GPUs yet. What can we do today, and when do we have to buy one?"*

To choose the GPU, try [ConfigIQ](https://configiq.io), a free calculator from the performance team of Red Hat. You give it a model and the traffic you expect, and it says which GPUs you need and how fast they answer. The numbers are estimates, and it does not know our small L4 or Ministral: use it for the customer, not for `earth-model`.

## 🧭 Not sure where to start?

Try it on your own first. If you are stuck or short of time, these hints name the objects to look for. The documentation tells you the rest.

The [solution](solution/README.md) has the files and the commands.

1. **Create the profiles.** It is the same page as on Venus. The CPU profile only asks for CPU and memory: allow at least 16 GiB.
2. **Deploy the model.** Create an `LLMInferenceService` in the project `mission-control`. You do not have to create a runtime: OpenShift AI brings it. Leave out the `router` section, so the model is only for applications inside the cluster.
3. **Call it.** The model has a `Service` that ends in `-kserve-workload-svc`, on port 8000. From the terminal of your workbench, use `curl` against `/v1/chat/completions`. The certificate comes from the cluster, so `curl` needs its `service-ca.crt`.
4. **Open the chat.** Create an Argo CD `Application` with the chart of Open WebUI. It needs the address of the model, ending in `/v1`, and the same certificate.

> [!CAUTION]
> Nothing here asks for a password: any application in the cluster can use the model, and whoever has the link can use the chat. It is fine for a lab, not for production. Mars fixes it.

## 🆘 Houston, we have a problem

| Symptom | Where to look first |
|---------|---------------------|
| The model pod stays `Pending` with `Insufficient nvidia.com/gpu` | Is the GPU node on? Does a test pod from Venus still have the only GPU? |
| With the `gpu-profile` of `rhoai-gitops`, the model never starts and there is no clear error | That profile uses a queue. `mission-control` needs the label `kueue.openshift.io/managed=true` and a `LocalQueue` called `serving-lq`. Or create your own profile, without a queue |
| The model pod starts and then dies | The vLLM log. Ministral accepts 256K tokens of context, and that needs more memory than an L4 has: check `--max-model-len` |
| `curl` cannot find the address, or does not trust the certificate | The address only works inside the cluster. Use the terminal of the workbench, and `--cacert` with the `service-ca.crt` of its service account |
| `curl` answers `404`, but the model is running | The `model` field of the request: it must match a name listed by `/v1/models` |
| Open WebUI opens, but its list of models is empty | The log of its pod. The address must end in `/v1`, and `AIOHTTP_CLIENT_SSL_CERT_FILE` must point to the `service-ca.crt` |
| Argo CD cannot create the chat | The project needs the label `argocd.argoproj.io/managed-by=openshift-gitops` |

**Simulator:** raise the maximum context length until the model no longer starts. Find the line in the log that tells you how much would have fitted. No GPU? Call the model with a wrong name and explain the error.

## Star charts

| Read | To learn |
|------|----------|
| [Deploy a first model, with or without a GPU](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/get_started-t_hhd_get_your_first_model_running) | The same deployment, step by step in the dashboard |
| [Model serving runtime selection](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/deploy-model_serving_runtime_selection) | How a runtime is chosen, and what each one supports |
| [Configure vLLM runtime arguments](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/optimize-vllm_configuration) | Latency, throughput and memory settings |
| [Validated model matrix](https://docs.redhat.com/en/documentation/red_hat_ai_inference/3.6/plan-model_support_matrix) | Size, address and tested GPUs of Ministral and the rest |
| [alvarolop/rhoai-serving](https://github.com/alvarolop/rhoai-serving) | Working examples to copy from |

## Done when

- [ ] `earth-model` is running in the project `mission-control`, and answers a chat request
- [ ] You can explain who can use the model now, and why that is not enough for a real project
- [ ] You chatted with the model in Open WebUI
- [ ] *(Extended mission)* You compared CPU and GPU, and can explain the difference
- [ ] You can answer the customer question in two minutes, without notes

**Next:** 🌙 [Moon](../03a-moon/README.md) *(optional)* or 🔴 [Mars](../04-mars/README.md).
