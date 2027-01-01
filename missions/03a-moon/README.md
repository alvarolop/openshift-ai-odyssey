# 🌙 Moon: validated models *(optional, orbits Earth)*

> [!NOTE]
> **Did you know?** On Apollo 15, David Scott [dropped a hammer and a feather](https://nssdc.gsfc.nasa.gov/planetary/lunar/apollo_15_feather_drop.html) on the Moon. They landed together, as Galileo had concluded centuries before.

## Why it matters

There are thousands of open models, and everybody asks which one to use. Here you learn to choose with evidence.

Red Hat tests a selection on real hardware and publishes the results, so you do not have to trust the headlines.

**Before you launch:** [Earth](../03-earth/README.md) is done and you have a real GPU. `gpt-oss-20b` runs on a single NVIDIA L4 with the configuration in `rhoai-serving`. With only one GPU, stop `earth-model` first and start it again when you finish.

## What you should be able to explain

- What "validated" means for a model, and what it does not promise
- How minimum vRAM, workload type and latency target narrow the choice
- What quantization saves, and what it can cost
- What the safety and security insights measure, and why they are not a certification

## Your challenge

### ⚙️ Platform crew leads

1. **Open the model catalog.** Enable it and find the models that Red Hat has validated.
2. **Size the hardware.** Choose a GPU for a chatbot, using only the published numbers.
3. **Check the numbers.** Is your own deployment as fast as the catalog says?

### 💻 App crew helps

1. **Choose and deploy one.** Shortlist three for your use case, deploy the best and write down why the others are out.
2. **Save five test prompts.** Keep the answers too: they are useful again on Titan.

### Together 🤝

Agree on an answer for this customer: *"A new model came out yesterday and it beats everything. Can we put it in production next week?"*

## 🧭 Not sure where to start?

Try it on your own first. If you are stuck or short of time, these hints name the objects to look for. The documentation tells you the rest.

1. **Open the catalog.** Set `aiHub` to `Managed` in the `DataScienceCluster`. Then, in the dashboard: **AI hub** > **Models** > **Catalog**.
2. **Read the numbers.** Open a validated model and look at its performance data. Choose the workload that looks like yours, and note the GPU and the time to first token.
3. **Deploy it.** Start from [your file of Earth](../03-earth/solution/earth-model.yaml), with the values of a ready configuration in `rhoai-serving`. Its charts expect a gateway, and that only comes on Mars.
4. **Measure your own.** [GuideLLM](https://github.com/vllm-project/guidellm) sends traffic and reports the same metrics. Use the same GPU and the same token lengths, or the comparison means nothing.
5. **Keep the prompts.** A text file with each question and its answer is enough.

## 🆘 Houston, we have a problem

| Symptom | Where to look first |
|---------|---------------------|
| The catalog does not appear | The `aiHub` component of the `DataScienceCluster` (called `modelregistry` before 3.6) |
| The model does not fit, although the weights do | The KV cache: context length and parallel requests need memory too |
| Your numbers are far from the published ones | Same GPU, same token lengths, same runtime command? Change one thing at a time |
| *No safety and security insights* | Nobody scanned that model. It is not an error, and it does not mean that the model is safe |

**Simulator:** pick a model that does *not* fit your GPU. Predict it from the catalog first, then deploy it and check if the log agrees with you.

## Star charts

| Read | To learn |
|------|----------|
| [Discover models in the catalog](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-viewing_models_in_the_catalog) | Filters and performance insights |
| [Assess safety and readiness](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-assess_model_safety_and_deployment_readiness) | What the scores mean, and their limits |
| [Validated models](https://docs.redhat.com/en/documentation/red_hat_ai_inference/3.6/plan-header_validated_models) | The current list |
| [alvarolop/rhoai-serving](https://github.com/alvarolop/rhoai-serving) | Ready configurations, sorted by the GPU they need |

## Done when

- [ ] You chose a model with data, and can defend the choice
- [ ] It answers requests on your GPU
- [ ] You compared your latency with the published one
- [ ] You can answer the customer question in two minutes, without notes

**Next:** 🔴 [Mars](../04-mars/README.md).
