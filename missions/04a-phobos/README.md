# 🛡️ Phobos: guardrails *(optional, orbits Mars)*

> [!NOTE]
> **Did you know?** Phobos gets [1.8 metres closer to Mars every hundred years](https://science.nasa.gov/mars/moons/phobos/). One day it will crash into the planet, or break into a ring.

## Why it matters

A model does what the prompt asks, including things you never wanted. Guardrails check every question and every answer.

They check the question before it reaches the model, and the answer before it reaches the user. Set once at the gateway, they protect every application.

**Before you launch:** [Mars](../04-mars/README.md) is done, because the policies attach to its tenants and subscriptions.

## What you should be able to explain

- The difference between input and output guardrails, and what each one costs in latency
- What personal data detection, prompt injection detection and safety detection look for
- What happens when a tenant and a subscription both define guardrails
- What "fail closed" means, and who will complain about it
- Why guardrails reduce risk but do not remove it

## Your challenge

### ⚙️ Platform crew leads

1. **Deploy the guardrails.** Start with one of the policies that are ready to use.
2. **Add two rules.** Block personal data for every team, and prompt injection for a single subscription.
3. **Measure the delay.** Every check takes time. Would your users notice?

### 💻 App crew helps

1. **Write ten test prompts.** Five that must be blocked and five that must pass.
2. **Count the mistakes.** Run them with and without guardrails. What got through?

### Together 🤝

Agree on an answer for this customer: *"If we turn on guardrails, are we safe?"*

## 🧭 Not sure where to start?

Try it on your own first. If you are stuck or short of time, these hints name the objects to look for. The documentation tells you the rest.

1. **Start the service.** Set `trustyai` to `Managed` in the `DataScienceCluster`, and create a `NemoGuardrails` object with a preconfigured policy.
2. **Describe the checks.** An `AIGuardrail` object points to that service. It lists each check, and says if it runs on the input, the output or both.
3. **Attach them.** Reference the `AIGuardrail` from the `AITenant` to protect every team, or from a `MaaSSubscription` to protect only one.
4. **Test them.** Write a small script that sends your ten prompts. For each one, note if it was blocked and how long it took. Run it again without guardrails.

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

**Next:** cross the asteroid belt to 🟤 [Jupiter](../05-jupiter/README.md).
