# 🔴 Mission 4 · Mars: distributed inference

> [!NOTE]
> **Did you know?** Mars rovers send almost all their data [through orbiters](https://science.nasa.gov/mars/mars-relay-network/). Which one they use varies from day to day.

## Why it matters

One copy of a model is a demo; real users need several. Here llm-d sends each request to the copy that can answer it sooner.

That is the copy that already has part of the work done, so people get faster answers from the same GPUs.

**Before you launch:** [Earth](../03-earth/README.md) is done. You need two replicas to see the effect. With one GPU or none, use the CPU example of the docs or two small models: you lose the speed, not the lesson.

## What you should be able to explain

- What the KV cache and the prefix cache are, and why routing should know about them
- What the endpoint picker (EPP) looks at before it chooses a replica
- The difference between `InferenceService` and `LLMInferenceService`
- What splitting prefill and decode solves, and when it is not worth it
- Why you scale a model on queue length and not on GPU utilization

## Your challenge

### ⚙️ Platform crew leads

1. **Prepare the gateway.** Install what llm-d needs to receive and route the requests.
2. **Run two copies of a model.** Deploy them behind one address, with the smart scheduler.
3. **Decide when to grow.** Choose the signal that adds a new copy, and the limits.

### 💻 App crew helps

1. **Feel the difference.** Send many requests with the same long instructions, then with different ones. Which are faster?

**Extended mission: Set speed targets.** Write down three that a user would notice.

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

1. **Create the gateway.** You need a `GatewayClass` and a `Gateway` called `openshift-ai-inference` in the namespace `openshift-ingress`. Red Hat Connectivity Link adds the authentication.
2. **Deploy the model.** This time the object is an `LLMInferenceService`. Ask for two replicas, and let its `router` section create the route and the scheduler.
3. **Scale it.** Install the Custom Metrics Autoscaler Operator, which is KEDA. Start with the number of waiting requests as the signal, and set a minimum and a maximum.
4. **Turn on the metrics.** Without user workload monitoring or the OpenShift AI observability stack, the dashboards stay empty.
5. **Send the traffic.** Use a long set of instructions, the same in every request. Repeat with different ones and compare the first token.

## 🆘 Houston, we have a problem

| Symptom | Where to look first |
|---------|---------------------|
| The dashboards are empty | The Cluster Observability Operator, the monitoring stack, and whether anyone has sent traffic yet |
| The service stays in `HTTPRoutesNotReady` | The gateway, then the `istiod` pod of the OpenShift gateway. The 3.6 release notes describe a crash with no workaround yet |
| ⚠️ Requests without a token answer `200` | Connectivity Link started before its dependencies and enforces nothing. Check that `Kuadrant` is ready, and restart its operator |
| One replica does all the work | The scheduler: ready endpoints, and requests per pod |
| First token is slow and the queue is empty | Long prompts. More replicas will not help |

**Simulator:** send steady traffic and remove one replica. Watch the queue, the cache and the first token, and say which one warned you first.

## Star charts

| Read | To learn |
|------|----------|
| [Distributed inference with llm-d](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/deploy-deploying_models_using_distributed_inference) | How to deploy it |
| [Observability for llm-d](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/observe-enabling_llmd_observability) | The three dashboards, and how to investigate with them |
| [Scale model serving](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/optimize-header_rhoai_3_scale_model_serving) | Autoscaling from metrics |
| [Intelligent routing test](https://github.com/alvarolop/rhoai-serving/blob/main/testing/05-intelligent-routing/README.md) | A way to measure the effect of the routing |
| [Monitoring models at every level](https://github.com/alvarolop/rhoai-gitops/blob/main/docs/monitoring-models.md) | Which metric to read for each symptom |

## Done when

- [ ] Two replicas answer behind one address
- [ ] You can show with a chart that shared prompts are faster
- [ ] A request without a token is rejected
- [ ] You can answer the customer question in two minutes, without notes

**Next:** cross the asteroid belt to 🟤 [Jupiter](../05-jupiter/README.md).
