# 🌙 Moon: validated models *(optional, orbits Earth)*

> [!NOTE]
> **Did you know?** On Apollo 15, David Scott [dropped a hammer and a feather](https://nssdc.gsfc.nasa.gov/planetary/lunar/apollo_15_feather_drop.html) on the Moon. They landed together, as Galileo had concluded centuries before.

## Why it matters

There are hundreds of thousands of open models, and customers ask which one to use. Red Hat tests a selection of them on real hardware and publishes the numbers. Learning to choose from evidence, instead of from the latest headline, is worth more than knowing any single model.

**Before you launch:** [Earth](../03-earth/README.md) is done and you have a real GPU. `gpt-oss-20b` runs on a single NVIDIA L4 with the configuration in `rhoai-serving`.

## What you should be able to explain

- What "validated" means for a model, and what it does not promise
- How minimum vRAM, workload type and latency target narrow the choice
- What quantization saves, and what it can cost
- What the safety and security insights measure, and why they are not a certification

## Your challenge

### Platform crew ⚙️

1. Enable the model catalog.
2. Choose hardware for a chatbot with 5 requests per second, using only the *Performance insights* tab.
3. Compare the published runtime command with the one you would have written.

### App crew 💻

1. Shortlist three models for one use case, and write down why the others are out.
2. Deploy the winner. `gpt-oss-20b` is a good default.
3. Save five prompts with their answers. You can reuse them on [Titan](../06a-titan/README.md).

### Together 🤝

Agree on an answer for this customer: *"A new model came out yesterday and it beats everything. Can we put it in production next week?"*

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
