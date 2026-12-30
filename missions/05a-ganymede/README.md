# 🛡️ Ganymede: guardrails *(optional, orbits Jupiter)*

> [!NOTE]
> **Did you know?** Ganymede is the largest moon in the solar system, larger than the planet Mercury. It is also the only moon known to have its own magnetic field: it carries its own shield.

## Why it matters

A model does what the prompt asks, including things that you never wanted. Guardrails check the request before it reaches the model, and the answer before it reaches the user. Applied at the gateway, one policy protects every application, and no developer has to remember to add it.

**Before you launch:** [Jupiter](../05-jupiter/README.md) is done, because the policies attach to its tenants and subscriptions.

## What you should be able to explain

- The difference between input and output guardrails, and what each one costs in latency
- What personal data detection, prompt injection detection and safety detection look for
- What happens when a tenant and a subscription both define guardrails
- What "fail closed" means, and who will complain about it
- Why guardrails reduce risk but do not remove it

## Your challenge

### Platform crew ⚙️

1. Deploy NeMo Guardrails with one of the preconfigured policies.
2. Block personal data for the whole tenant.
3. Add prompt injection detection to a single subscription.

### App crew 💻

1. Write five prompts that must be blocked and five that must pass.
2. Run them with and without guardrails. Count the misses and the false alarms.
3. Measure the extra latency, and decide if your user would notice.

### Together 🤝

Agree on an answer for this customer: *"If we turn on guardrails, are we safe?"*

## 🆘 Houston, we have a problem

| Symptom | Where to look first |
|---------|---------------------|
| Requests with `stream: true` are rejected | Output guardrails do not support streaming. Use input checks only, or give up streaming |
| External models answer `401` or `403` since you added a guardrail | Known issue in 3.6. Keep guardrails and external models in separate tenants |
| Every request is rejected, even harmless ones | The NeMo Guardrails pods, and the timeout of the check: if the service does not answer, the gateway rejects the request |
| A prompt that should be blocked gets through | Which checks are attached to that subscription, and whether they run on input, output or both |

**Simulator:** stop the guardrails service and send a harmless prompt. Is it answered or rejected? Decide if that is what your customer wants.

## Star charts

| Read | To learn |
|------|----------|
| [Protect applications with MaaS guardrails](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/secure-protect_ai_applications_with_maas_guardrails) | How policies combine, and in which order |
| [Get started with MaaS guardrails](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/secure-getting_started_with_maas_guardrails) | A complete example with an attack and its defence |
| [NeMo Guardrails with an LLM](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/secure-deploying_the_nemo_guardrails_service_with_an_llm) | The preconfigured policies, and use without the gateway |
| [Guardrails test in `rhoai-serving`](https://github.com/alvarolop/rhoai-serving/blob/main/testing/04-guardrails/README.md) | Prompts to try |

## Done when

- [ ] A prompt with personal data is blocked for everyone
- [ ] A prompt injection is blocked for one subscription only
- [ ] You know how many of your ten prompts were judged wrongly
- [ ] You can answer the customer question in two minutes, without notes

**Next:** 🪐 [Saturn](../06-saturn/README.md).
