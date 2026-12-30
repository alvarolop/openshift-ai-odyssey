# 🟤 Mission 5 · Jupiter: Models as a Service

> [!NOTE]
> **Did you know?** The main antenna of the Galileo probe never opened fully. With a tiny one and data compression, the team still [aimed for 70 % of its science goals](https://www.jpl.nasa.gov/news/press_kits/gllarpk.pdf).

## Why it matters

Once a company has two models and three teams, it needs answers: who can use which model, how much, and who pays. Models as a Service puts one gateway in front of all the models, your own and external ones. Teams get an API key in minutes and the platform keeps control. For the app crew, this is where the cluster disappears and only an API remains.

**Before you launch:** at least one model works ([Earth](../03-earth/README.md) or [Mars](../04-mars/README.md)).

## What you should be able to explain

- What a subscription controls, what an authorization policy controls, and why a model needs both
- What the difference is between `401`, `403` and `429` for the person who calls
- Why the limit is in tokens and not in requests
- What you gain by putting an external model behind the same gateway
- When a tenant is worth it, and when a subscription is enough

## Your challenge

### Platform crew ⚙️

1. Enable Models as a Service and publish one model.
2. Create two subscriptions for two teams, with different limits.
3. Add an external model behind the same gateway. *(optional, needs a key from a provider)*

### App crew 💻

1. Create your own API key and call the model from code, with any OpenAI client.
2. Reach your limit. What should a good application do then?
3. Connect a tool that you already use, such as a chat interface or a coding assistant.

### Together 🤝

Agree on an answer for this customer: *"Every department pays for its own AI provider with a credit card. How do we bring order without slowing anybody down?"*

## 📡 Telemetry

**The question to answer:** who consumes, and how much?

| Signal | Where | What it tells you |
|--------|-------|-------------------|
| Tokens per subscription and model | **Observe & monitor**, *Usage* *(Technology Preview, exports CSV)* | What to show, or charge, to each team |
| Requests rejected by the limit | Same dashboard, *Rate limited* | Whether a limit is too low or somebody abuses it |
| Gateway latency and errors | Istio and Authorino metrics in Prometheus | Whether the time is lost before the model |

The metrics do not name users by default. Turning that on is a privacy decision, so ask before you do it.

## 🆘 Houston, we have a problem

| Symptom | Where to look first |
|---------|---------------------|
| ⚠️ A call without an API key answers `200` | Connectivity Link started before its dependencies and enforces nothing. Check that `Kuadrant` is ready, and restart its operator |
| A published model stays `Pending` | It needs a subscription *and* an authorization policy, even if its pods are healthy |
| A valid key gets `403` | The authorization policy of that model |
| Long answers are cut after about 45 seconds | The Connectivity Link version: 1.5.0 has this bug, and 1.5.1 fixes it |
| A client uses the model but its token count does not move | The endpoint. Only `/v1/chat/completions` counts tokens; `/v1/messages` and `/v1/responses` do not |

**Simulator:** produce a `401`, a `403` and a `429` on purpose. Your partner must say, from the response alone, what you broke.

## Star charts

| Read | To learn |
|------|----------|
| [Configure and manage Models as a Service](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/configure-header_rhoai_3_configure_and_manage_maas) | Installation, subscriptions and policies |
| [Monitor usage](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/configure-maas_observability) | The dashboard, and what each number means |
| [Set up several tenants](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/configure-set_up_maas_multi_tenancy) | How to isolate teams from each other |
| [MaaS scripts in `rhoai-serving`](https://github.com/alvarolop/rhoai-serving/blob/main/docs/011-maas.md) | Subscriptions, keys and tests to copy from |

## Done when

- [ ] Two teams call the same model with different limits
- [ ] A call without a key is rejected
- [ ] You can show the tokens used by each team
- [ ] You can answer the customer question in two minutes, without notes

**Next:** 🛡️ [Ganymede](../05a-ganymede/README.md) *(optional)* or 🪐 [Saturn](../06-saturn/README.md).
