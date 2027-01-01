# 🟤 Mission 5 · Jupiter: distributed inference

> [!NOTE]
> **Did you know?** The main antenna of the Galileo probe never opened fully. With a tiny one and data compression, the team still [aimed for 70 % of its science goals](https://www.jpl.nasa.gov/news/press_kits/gllarpk.pdf).

## Why it matters

Your model is open to everybody, and one copy is not enough. Here llm-d sends each request to the copy that can answer it sooner.

That is the copy that already has part of the work done, so people get faster answers from the same GPUs.

**Before you launch:** [Mars](../04-mars/README.md) is done. You need two replicas to see the effect, and each one needs its own GPU. So **this is the only mission that needs two GPUs**: add the second one for the test, and remove it when you finish. No GPU? Use the CPU example of the docs: you lose the speed, not the lesson.

## What you should be able to explain

- What the KV cache and the prefix cache are, and why routing should know about them
- What the endpoint picker (EPP) looks at before it chooses a replica
- What splitting prefill and decode solves, and when it is not worth it
- Why you scale a model on queue length and not on GPU utilization

## Your challenge

### 💻 App crew leads

1. **Create the traffic.** Call the model like many users at the same time, until one copy is not enough.
2. **Feel the difference.** With two copies, send many requests with the same long instructions, then with different ones. Which are faster?
3. **Decide when to grow.** Choose the signal that adds a new copy, and the limits.

### ⚙️ Platform crew helps

1. **Turn on the metrics.** Without them, you cannot see why a model is slow.
2. **Run two copies of a model.** Add a second GPU only for this mission, and keep both copies behind the same address.

**Extended mission: Change how llm-d chooses.** Replace the default rules of the scheduler with yours, and see what happens to the cache.

### Together 🤝

Agree on an answer for this customer: *"Our chatbot is slow at ten in the morning. Do we buy more GPUs?"*

## 📡 Telemetry

**Measure it: Why is it slow?** Look at the waiting requests, the first token and the cache, in that order.

| Signal | Where | What it tells you |
|--------|-------|-------------------|
| Request rate, errors and tokens | **Observe & monitor**, *LLM Traffic* | Whether there is a problem at all |
| Time to first token, inter-token latency and cache hit rate | *LLM Performance* | Whether the time goes into the queue, the prompt or the answer |
| Waiting requests and KV cache per replica | *LLM Utilization* | Whether replicas are full, or only one of them is |

Read them in that order. Use percentiles, never averages: users remember the slow answers.

## 🧭 Not sure where to start?

Try it on your own first. If you are stuck or short of time, these hints name the objects to look for. The documentation tells you the rest.

1. **Turn on the metrics.** Without user workload monitoring or the OpenShift AI observability stack, the dashboards stay empty.
2. **Create the traffic.** [GuideLLM](https://github.com/vllm-project/guidellm) sends many requests at once. Your subscription from Mars has a limit, so raise it first.
3. **Run two copies.** Scale the GPU `MachineSet` from Venus to `2`, and wait for the node. Then, in `earth-model`, ask for two replicas and add `scheduler: {}` to the `router` section that you wrote on Mars. Empty means the default rules, and they are enough. The address does not change.
4. **Feel the difference.** Use a long set of instructions, the same in every request. Repeat with different ones and compare the first token.
5. **Scale it.** Install the Custom Metrics Autoscaler Operator, which is KEDA. Start with the number of waiting requests as the signal, and set a minimum and a maximum. With two GPUs, the maximum is two.
6. **Extended mission.** Your rules are an `EndpointPickerConfig`, inside `scheduler.config.inline`. Start with an easy one that looks only at the queue. Then add the cache, and play with the weights.

The [solution](solution/README.md) has the files for the two copies and for the extended mission.

> [!CAUTION]
> **Remove the second GPU when you finish.** It costs money every hour, and no later planet needs it. Only [Ganymede](../05a-ganymede/README.md) uses it again, so visit that moon first if you want to. Delete the autoscaler if you created one, put `earth-model` back to one replica, and scale the `MachineSet` back to `1`.

## 🆘 Houston, we have a problem

| Symptom | Where to look first |
|---------|---------------------|
| The dashboards are empty | The Cluster Observability Operator, the monitoring stack, and whether anyone has sent traffic yet |
| The service stays in `HTTPRoutesNotReady` | The gateway, then the `istiod` pod of the OpenShift gateway. The 3.6 release notes describe a crash with no workaround yet |
| The second copy stays `Pending` | It needs its own GPU. Is the second node ready? If it never appears, look at the `Machine`: AWS may have a limit on GPU instances |
| Many requests answer `429` | The limit of your subscription from Mars, not the model |
| One replica does all the work | The scheduler: ready endpoints, and requests per pod |
| First token is slow and the queue is empty | Long prompts. More replicas will not help |

**Simulator:** send steady traffic and remove one replica. Watch the queue, the cache and the first token, and say which one warned you first.

## Star charts

| Read | To learn |
|------|----------|
| [Distributed inference with llm-d](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/deploy-deploying_models_using_distributed_inference) | How to deploy it |
| [Configure the scheduler](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/optimize-scheduler_configuration) | The default rules, and how to write yours |
| [Observability for llm-d](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/observe-enabling_llmd_observability) | The three dashboards, and how to investigate with them |
| [Scale model serving](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/optimize-header_rhoai_3_scale_model_serving) | Autoscaling from metrics |
| [Intelligent routing test](https://github.com/alvarolop/rhoai-serving/blob/main/testing/05-intelligent-routing/README.md) | A way to measure the effect of the routing |
| [Monitoring models at every level](https://github.com/alvarolop/rhoai-gitops/blob/main/docs/monitoring-models.md) | Which metric to read for each symptom |

## Done when

- [ ] Two replicas answer behind one address
- [ ] You can show with a chart that shared prompts are faster
- [ ] You can say which signal adds a new copy, and why
- [ ] The second GPU is gone, and `earth-model` still answers with one replica
- [ ] You can answer the customer question in two minutes, without notes

**Next:** 🚦 [Ganymede](../05a-ganymede/README.md) *(optional)* or 🪐 [Saturn](../06-saturn/README.md).
