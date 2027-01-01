# 🌙 Moon: validated models *(optional, orbits Earth)*

> [!NOTE]
> **Did you know?** On Apollo 15, David Scott [dropped a hammer and a feather](https://nssdc.gsfc.nasa.gov/planetary/lunar/apollo_15_feather_drop.html) on the Moon. They landed together, as Galileo had concluded centuries before.

## Why it matters

On Earth we gave you a model that works. Here you learn to find the next one yourself, because every customer asks which model to use.

There are thousands of open models. Red Hat tests a selection on real hardware and publishes the results, so you do not have to trust the headlines.

**Before you launch:** [Earth](../03-earth/README.md) is done. You do not need another GPU: this is research, and only the extended mission deploys a model.

## What you should be able to explain

- What "validated" means for a model, and what it does not promise
- What you find in the OpenShift AI catalog, and what you find in the Red Hat AI page of Hugging Face
- How the model, the traffic and the latency target decide the GPU
- What quantization saves, and what it can cost

## Your challenge

Help this customer: *"We want a chatbot for our 500 employees. Which model, and on which GPU?"*

### ⚙️ Platform crew leads

1. **Explore the catalog.** Enable it in OpenShift AI, and find the validated models for a chatbot.
2. **Size it.** Use [ConfigIQ](https://configiq.io) to see which GPU the chatbot needs, and how many.

### 💻 App crew helps

1. **Explore Hugging Face.** In the [Red Hat AI page](https://huggingface.co/RedHatAI), find two versions of the same model with different quantization. What changes?
2. **Save five test prompts.** Write what this customer would ask, and keep the answers of `earth-model`. They are useful again on Saturn.

**Extended mission: Land your model.** Deploy the one you chose. With only one GPU, stop `earth-model` first.

### Together 🤝

Choose one model and one GPU for the customer, and write down why the others are out. Then answer: *"A new model came out yesterday and it beats everything. Can we use it next week?"*

## 🧭 Not sure where to start?

Try it on your own first. If you are stuck or short of time, these hints name the objects to look for. The documentation tells you the rest.

1. **Open the catalog.** Set `aiHub` to `Managed` in the `DataScienceCluster`. In the dashboard, go to **AI hub** > **Models** > **Catalog** and turn on **Model performance view**. It shows only validated models, and starts with the chatbot workload.
2. **Read a model.** The **Performance insights** tab compares GPUs, and the versions of the model. Look at the time to first token and the minimum vRAM.
3. **Use Hugging Face.** Red Hat AI groups the validated models in collections, by date. Not everything on the page is validated: look for the badge in the model card. To compare versions, try `Ministral-3-14B`, the big brother of `earth-model`. The card of its `NVFP4` version has an accuracy table: what gets worse?
4. **Use ConfigIQ.** In **Recommend sizing**, write `openai/gpt-oss-20b`, choose a GPU and the *Interactive chat* workload. Then change the traffic: when do you need one more GPU? It is a free calculator from the performance team of Red Hat, and its numbers are estimates.
5. **Extended mission.** `gpt-oss-20b` runs on a single NVIDIA L4. Start from [your file of Earth](../03-earth/solution/earth-model.yaml), with the values of [`rhoai-serving`](https://github.com/alvarolop/rhoai-serving). At the end, put `earth-model` back: Mars needs it.

## 🆘 Houston, we have a problem

| Symptom | Where to look first |
|---------|---------------------|
| The catalog does not appear | The `aiHub` component of the `DataScienceCluster` (called `modelregistry` before 3.6) |
| The model does not fit, although the weights do | The KV cache: context length and parallel requests need memory too |
| ConfigIQ does not know your model or your GPU | It has its own list, without the L4. Try the original model instead of the quantized one, or a similar GPU |
| The catalog and ConfigIQ do not agree | The catalog shows measurements and ConfigIQ estimates. Compare the same GPU and the same token lengths |
| The name of the model does not say the quantization | Read the model card. For example, `Ministral-3-14B-Instruct-2512` is already in FP8 |
| *No safety and security insights* | Nobody scanned that model. It is not an error, and it does not mean that the model is safe |

**Simulator:** pick a model that does *not* fit your GPU. Explain why with the numbers of the catalog. In the extended mission, you can deploy it and check if the log agrees with you.

## Star charts

| Read | To learn |
|------|----------|
| [Discover models in the catalog](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-viewing_models_in_the_catalog) | Filters and performance insights |
| [Assess safety and readiness](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-assess_model_safety_and_deployment_readiness) | What the scores mean, and their limits |
| [Validated models](https://docs.redhat.com/en/documentation/red_hat_ai_inference/3.6/plan-header_validated_models) | The current list |
| [alvarolop/rhoai-serving](https://github.com/alvarolop/rhoai-serving) | Ready configurations, sorted by the GPU they need |

## Done when

- [ ] You found a validated model in the catalog and its page in Hugging Face
- [ ] You know which GPU it needs, and how many, for a given traffic
- [ ] You chose a model with data, and can defend the choice
- [ ] You can answer the customer questions in two minutes, without notes

**Next:** 🔴 [Mars](../04-mars/README.md).
