# 🟤 Mission 5 · Jupiter: distributed inference

> [!NOTE]
> **Did you know?** The main antenna of the Galileo probe never opened fully. With a tiny one and data compression, the team still [aimed for 70 % of its science goals](https://www.jpl.nasa.gov/news/press_kits/gllarpk.pdf).

## Why it matters

Many users ask questions that start with the same instructions. Here llm-d sends them to the copy that already knows that part.

That copy reuses its cache, so people get faster answers from the same GPUs. It is the default of llm-d: you only have to turn it on.

**Before you launch:** [Mars](../04-mars/README.md) is done. You need two replicas to see the effect, and each one needs its own GPU. So **this is the only mission that needs two GPUs**: add the second one for the test, and remove it when you finish. No GPU? Use the CPU example of the docs: you lose the speed, not the lesson.

## What you should be able to explain

- What the prefix cache saves, and why the start of the prompt matters
- Why a normal load balancer wastes that cache, and llm-d does not
- When a second copy helps, and when it does not

## Your challenge

### 💻 App crew leads

1. **Create the traffic.** Send many questions that start with the same long instructions, as a real chatbot does.
2. **Feel the difference.** Now give each question different instructions. Which ones are faster, and why?

### ⚙️ Platform crew helps

1. **Turn on the metrics.** Without them, you cannot see if the cache is used.
2. **Run two copies of a model.** Add a second GPU only for this mission, and keep both copies behind the same address.

### Together 🤝

Agree on an answer for this customer: *"Our chatbot is slow at ten in the morning. Do we buy more GPUs?"*

## 📡 Telemetry

**Measure it: Does it reuse the cache?** Compare the cache hit rate and the first token in your two tests.

| Signal | Where | What it tells you |
|--------|-------|-------------------|
| Cache hit rate | **Observe & monitor**, *LLM Performance* | How much work llm-d saves |
| Time to first token | *LLM Performance* | What the user notices |
| Waiting requests per replica | *LLM Utilization* | Whether the copies are full. Only then you need one more |

Use percentiles, never averages: users remember the slow answers.

## 🧭 Not sure where to start?

Try it on your own first. If you are stuck or short of time, these hints name the objects to look for. The documentation tells you the rest.

1. **Turn on the metrics.** Without user workload monitoring or the OpenShift AI observability stack, the dashboards stay empty.
2. **Run two copies.** Scale the GPU `MachineSet` from Venus to `2`, and wait for the node. Then, in `earth-model`, ask for two replicas and add `scheduler: {}` to the `router` section that you wrote on Mars. Empty means the default rules, and they are enough. The address does not change.
3. **Create the traffic.** A small script with `curl` is enough. The instructions must be long, and go at the **start** of the prompt. Your subscription from Mars has a limit, so raise it first.
4. **Feel the difference.** Look at the time to first token, not at the whole answer.

The [solution](solution/README.md) has the commands and a script for the traffic.

> [!CAUTION]
> **Remove the second GPU when you finish.** It costs money every hour, and no later planet needs it. Only [Ganymede](../05a-ganymede/README.md) uses it again, so visit that moon first if you want to. Put `earth-model` back to one replica, and scale the `MachineSet` back to `1`.

## 🆘 Houston, we have a problem

| Symptom | Where to look first |
|---------|---------------------|
| The dashboards are empty | The Cluster Observability Operator, the monitoring stack, and whether anyone has sent traffic yet |
| The service stays in `HTTPRoutesNotReady` | The gateway, then the `istiod` pod of the OpenShift gateway. The 3.6 release notes describe a crash with no workaround yet |
| The second copy stays `Pending` | It needs its own GPU. Is the second node ready? If it never appears, look at the `Machine`: AWS may have a limit on GPU instances |
| Many requests answer `429` | The limit of your subscription from Mars, not the model |
| One replica does almost all the work | With the same instructions, it is normal: that copy has the cache. Try with different instructions before you look for a problem |
| First token is slow and the queue is empty | Long prompts. More replicas will not help |

**Simulator:** delete the pod of one copy while you send traffic. Do the users notice? What happens to the cache of the new one?

## Star charts

| Read | To learn |
|------|----------|
| [Distributed inference with llm-d](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/deploy-deploying_models_using_distributed_inference) | How to deploy it |
| [Observability for llm-d](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/observe-enabling_llmd_observability) | The three dashboards, and how to investigate with them |
| [Intelligent routing test](https://github.com/alvarolop/rhoai-serving/blob/main/testing/05-intelligent-routing/README.md) | A way to measure the effect of the routing |
| [Monitoring models at every level](https://github.com/alvarolop/rhoai-gitops/blob/main/docs/monitoring-models.md) | Which metric to read for each symptom |

**For another day:** [change the rules of the scheduler](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/optimize-scheduler_configuration) or [add copies automatically](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/optimize-header_rhoai_3_scale_model_serving). You do not need them to start.

## Done when

- [ ] Two replicas answer behind one address
- [ ] You can show with a chart that shared prompts are faster
- [ ] You can explain why requests that start the same go to the same copy
- [ ] The second GPU is gone, and `earth-model` still answers with one replica
- [ ] You can answer the customer question in two minutes, without notes

**Next:** 🚦 [Ganymede](../05a-ganymede/README.md) *(optional)* or 🪐 [Saturn](../06-saturn/README.md).
