# 🔴 Mission 4 · Mars: distributed inference

> [!NOTE]
> **Did you know?** Mars is home to Olympus Mons, a volcano about 22 km high and 600 km wide. It is so wide that, from its edge, the slope hides behind the horizon. A Martian day is only about 40 minutes longer than ours.

## Why it matters

One replica of a model is a demo. With several replicas, a plain load balancer sends each request anywhere, and every replica computes the same system prompt again. llm-d routes each request to the replica that already has part of the work done. The result is a faster answer with the same GPUs, and that is an easy argument to defend in front of a customer.

**Before you launch:** [Earth](../03-earth/README.md) is done. You need two replicas to see the effect. With one GPU or none, use the CPU example of the docs or two small models: you lose the speed, not the lesson.

## What you should be able to explain

- What the KV cache and the prefix cache are, and why routing should know about them
- What the endpoint picker (EPP) looks at before it chooses a replica
- The difference between `InferenceService` and `LLMInferenceService`
- What splitting prefill and decode solves, and when it is not worth it
- Why you scale a model on queue length and not on GPU utilization

## Your challenge

### Platform crew ⚙️

1. Prepare the gateway and the operators that llm-d needs.
2. Deploy a model with two replicas and the scheduler.
3. Decide how it scales: which signal, which limits, and how long a new replica takes to be useful.

### App crew 💻

1. Send many requests that share a long system prompt, and note the time to first token.
2. Repeat with a different system prompt in every request. Explain the difference.
3. Write down three targets that a chatbot user would notice.

### Together 🤝

Agree on an answer for this customer: *"Our chatbot is slow at ten in the morning. Do we buy more GPUs?"*

## 📡 Telemetry

**The question to answer:** why is it slow?

| Signal | Where | What it tells you |
|--------|-------|-------------------|
| Request rate, errors and tokens | **Observe & monitor**, *LLM Traffic* | Whether there is a problem at all |
| Time to first token, inter-token latency and cache hit rate | *LLM Performance* | Whether the time goes into the queue, the prompt or the answer |
| Waiting requests and KV cache per replica | *LLM Utilization* | Whether replicas are full, or only one of them is |

Read them in that order. Use percentiles, never averages: users remember the slow answers.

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
