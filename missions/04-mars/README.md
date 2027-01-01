# 🔴 Mission 4 · Mars: Models as a Service

> [!NOTE]
> **Did you know?** Mars rovers send almost all their data [through orbiters](https://science.nasa.gov/mars/mars-relay-network/). Which one they use varies from day to day.

## Why it matters

On Earth, anybody in the cluster could use the model. Now many people want it, also from outside: each one needs a key and a limit.

That is Models as a Service: one door in front of every model. Teams get a key in minutes, and the platform knows who uses what, and how much.

**Before you launch:** [Earth](../03-earth/README.md) is done, and `earth-model` is still in orbit.

## What you should be able to explain

- What is missing when a model has no gateway: who calls, how much, and from where
- What a subscription controls, what an authorization policy controls, and why a model needs both
- What the difference is between `401`, `403` and `429` for the person who calls
- What Red Hat Connectivity Link does, and why Earth worked without it
- Why the limit is in tokens and not in requests
- What you gain by putting an external model behind the same gateway
- When a tenant is worth it, and when a subscription is enough

## Your challenge

### ⚙️ Platform crew leads

1. **Open the door.** Install Red Hat Connectivity Link, and then Models as a Service with its gateway.
2. **Publish a model.** Put `earth-model` behind that door. You do not need a second copy.
3. **Create two subscriptions.** Give two teams the same model with different limits.

### 💻 App crew helps

1. **Get your own API key.** Create it yourself, and use it in your chat from Earth with the new address.
2. **Reach your limit.** See what happens then, and decide how a good application reacts.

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

The installation has many parts and they change often, so the platform crew follows the official documentation. The app crew has a [solution](solution/README.md) with the commands. These are the ideas:

1. **Prepare the platform.** Earth did not need this. [Red Hat Connectivity Link](https://docs.redhat.com/en/documentation/red_hat_connectivity_link/latest/html/installing_connectivity_link/rhcl-install-on-ocp) checks who calls and counts the limits. Then you need a `Gateway` and a database, and you turn on Models as a Service in the `DataScienceCluster`. Follow [the guide](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/configure-header_rhoai_3_configure_and_manage_maas), and [check the installation](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/configure-verify_maas_installation) before you go on.
2. **Move `earth-model` to the door.** [Change its gateway](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/deploy-gateway_discovery_for_llmd) to the one of Models as a Service, and turn on the authentication that Earth had off. Then publish it with a `MaaSModelRef`.
3. **Give access and limits.** `MaaSAuthPolicy` says who may call the model, and `MaaSSubscription` says how many tokens they get. You [need both](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/configure-manage_maas_resources_using_yaml). To see a `429` soon, set a tiny limit, such as 100 tokens per minute. Raise it again at the end: later missions send many requests.
4. **Use it from outside.** Create your key in **Gen AI studio** > **API keys**. Any OpenAI client works with it and the new address. If the cluster has Let's Encrypt certificates, you must remove the CA of Earth from the chat: with it, the chat trusts nothing else.

## 🆘 Houston, we have a problem

| Symptom | Where to look first |
|---------|---------------------|
| ⚠️ A call without an API key answers `200` | Connectivity Link started before its dependencies and enforces nothing. Check that `Kuadrant` is ready, and restart its operator |
| The model stays in `HTTPRoutesNotReady` | The gateway must be ready and accept the project `mission-control`, and Connectivity Link must be installed |
| The chat from Earth does not work with the new address | It needs your API key. It also trusts only the certificates from inside the cluster: remove `AIOHTTP_CLIENT_SSL_CERT_FILE` |
| `curl` does not trust the new address | The cluster has no public certificate. Install one, for example from Let's Encrypt, and do not use `-k` |
| A published model stays `Pending` | It needs a subscription *and* an authorization policy, even if its pods are healthy |
| A valid key gets `403` | The authorization policy of that model |
| Long answers are cut after about 45 seconds | The Connectivity Link version: 1.5.0 has this bug, and 1.5.1 fixes it |
| A client uses the model but its token count does not move | The endpoint. Only `/v1/chat/completions` counts tokens; `/v1/messages` and `/v1/responses` do not |

**Simulator:** produce a `401`, a `403` and a `429` on purpose. Your partner must say, from the response alone, what you broke.

## Star charts

| Read | To learn |
|------|----------|
| [Configure and manage Models as a Service](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/configure-header_rhoai_3_configure_and_manage_maas) | Installation, subscriptions and policies |
| [Gateway for llm-d](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/deploy-gateway_discovery_for_llmd) | How to change the gateway of a model that is already running |
| [Monitor usage](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/configure-maas_observability) | The dashboard, and what each number means |
| [Set up several tenants](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/configure-set_up_maas_multi_tenancy) | How to isolate teams from each other |
| [MaaS scripts in `rhoai-serving`](https://github.com/alvarolop/rhoai-serving/blob/main/docs/011-maas.md) | Subscriptions, keys and tests to copy from |

## Done when

- [ ] `earth-model` answers from outside the cluster
- [ ] Two teams call the same model with different limits
- [ ] A call without a key is rejected
- [ ] You can show the tokens used by each team
- [ ] You can answer the customer question in two minutes, without notes

**Next:** 🛡️ [Phobos](../04a-phobos/README.md) or 🚦 [Deimos](../04b-deimos/README.md) *(both optional)*, or cross the asteroid belt to 🟤 [Jupiter](../05-jupiter/README.md).
