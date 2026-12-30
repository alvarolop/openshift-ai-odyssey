# 🟤 Mission 5 · Jupiter: Models as a Service

> [!NOTE]
> **Did you know?** The main antenna of the Galileo probe never opened fully. With a tiny one and data compression, the team still [aimed for 70 % of its science goals](https://www.jpl.nasa.gov/news/press_kits/gllarpk.pdf).

## Why it matters

With several models and teams, somebody has to decide who can use what, and how much. Here you put one door in front of every model.

That is Models as a Service. Teams get a key in minutes, and the platform keeps control of access and consumption.

**Before you launch:** at least one model works ([Earth](../03-earth/README.md) or [Mars](../04-mars/README.md)).

## What you should be able to explain

- What a subscription controls, what an authorization policy controls, and why a model needs both
- What the difference is between `401`, `403` and `429` for the person who calls
- Why the limit is in tokens and not in requests
- What you gain by putting an external model behind the same gateway
- When a tenant is worth it, and when a subscription is enough

## Your challenge

### 💻 App crew leads

1. **Get your own API key.** Create it yourself and call a model from your code.
2. **Reach your limit.** See what happens then, and decide how a good application reacts.
3. **Connect a tool you use.** For example, a chat interface or a coding assistant.

### ⚙️ Platform crew helps

1. **Publish a model.** Enable Models as a Service and put one of your models behind it.
2. **Create two subscriptions.** Give two teams the same model with different limits.

**Extended mission: Add an external model.** Put it behind the same gateway. You need a key from a provider.

### Together 🤝

Agree on an answer for this customer: *"Every department pays for its own AI provider with a credit card. How do we bring order without slowing anybody down?"*

## 📡 Telemetry

**Measure it: Who consumes, and how much?** Look at the tokens used by each team and the requests over the limit.

| Signal | Where | What it tells you |
|--------|-------|-------------------|
| Tokens per subscription and model | **Observe & monitor**, *Usage* *(Technology Preview, exports CSV)* | What to show, or charge, to each team |
| Requests rejected by the limit | Same dashboard, *Rate limited* | Whether a limit is too low or somebody abuses it |
| Gateway latency and errors | Istio and Authorino metrics in Prometheus | Whether the time is lost before the model |

The metrics do not name users by default. Turning that on is a privacy decision, so ask before you do it.

## 🧭 Not sure where to start?

Try it on your own first. If you are stuck or short of time, these hints name the objects to look for. The documentation tells you the rest.

1. **Prepare the base.** Models as a Service needs Red Hat Connectivity Link, a PostgreSQL database and a `Gateway` called `maas-default-gateway` in `openshift-ingress`.
2. **Turn it on.** In the `DataScienceCluster`, set `aigateway` and its `modelsAsAService` to `Managed`.
3. **Publish a model.** Deploy it behind that gateway, and create a `MaaSModelRef` that points to it.
4. **Give access and limits.** `MaaSAuthPolicy` says who may call the model. `MaaSSubscription` says how many tokens they get. You need both, and one subscription for each team.
5. **Use it.** Each person creates their own key. Any OpenAI client works with that key and the address of the gateway. To see a `429` soon, set a tiny limit, such as 100 tokens per minute.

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
