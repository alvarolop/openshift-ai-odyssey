# 🌊 Mission 8 · Neptune: AgentOps with OpenShell

> [!NOTE]
> **Did you know?** Neptune was [the first planet located with mathematics](https://science.nasa.gov/neptune/neptune-facts/): something unseen was disturbing the orbit of Uranus.

## Why it matters

An agent that runs code is a program that nobody has reviewed, using your permissions. Here you let it work inside a sandbox.

It reaches only what it needs, and every step is recorded.

> [!WARNING]
> OpenShell is a **Technology Preview**: learn it and show it, but do not promise it for production yet. Running its sandboxes in Kata virtual machines is still experimental.

**Before you launch:** [Uranus](../07-uranus/README.md) is done, and you have a model behind [Mars](../04-mars/README.md). The traces go to MLflow, from [Jupiter](../05-jupiter/README.md).

## What you should be able to explain

- What can go wrong when an agent runs code, with three examples
- What each layer does: OpenShell decides what the agent may touch, Agent Sandbox creates the pod, and Kata puts it in a virtual machine
- How an agent can use a model without ever seeing the API key
- Why an agent needs its own identity, different from the user's
- What a trace shows that a log does not

## Your challenge

### 💻 App crew leads

1. **Run an agent in a sandbox.** Give a coding agent a small task and let it finish.
2. **Try to break the rules.** Ask it for its API key, or to open a website that is not allowed.
3. **Explain one decision.** Use its trace to tell the story of what it did.

### ⚙️ Platform crew helps

1. **Install OpenShell.** Let users log in with your identity provider.
2. **Write a strict policy.** Allow the model and one website, and nothing else.

**Extended mission: Follow the records.** Find where every allowed and denied action is recorded.

### Together 🤝

Agree on an answer for this customer: *"Our developers already run coding agents on their laptops. Why should we move them to the platform?"*

## 📡 Telemetry

**Measure it: What did the agent do, and why?** Follow its traces step by step, and check which actions were denied.

| Signal | Where | What it tells you |
|--------|-------|-------------------|
| Traces: prompts, tool calls and duration of each step | **Observe & monitor**, *Agent traces* (MLflow) | Why the agent took that decision, and where the time went |
| Allowed and denied actions | OpenShell dashboard, or `openshell logs <agent> --source sandbox` | What it tried to do, even if it failed |
| Tokens per agent | The *Usage* dashboard from Mars, with one subscription per agent | What each agent costs |

A trace needs help from your application: if the agent is not instrumented, there is nothing to see.

## 🧭 Not sure where to start?

Try it on your own first. If you are stuck or short of time, these hints name the objects to look for. The documentation tells you the rest.

1. **Install it.** OpenShell is not a component of the `DataScienceCluster`: it has its own installer. Before you start, you need an identity provider with OIDC, such as Keycloak.
2. **Connect.** Register the gateway in the `openshell` CLI and log in. Each user also needs to be a member of a workspace.
3. **Add the model as a provider.** The key from Mars stays in OpenShell. The agent uses the model and never sees the key.
4. **Write the policy.** Deny everything first, and then allow the model and one website. You give the image, the provider and the policy to `openshell sandbox create`.
5. **Look at what happened.** `openshell logs <sandbox> --source sandbox` shows what was allowed and denied. For the traces, turn on MLflow tracing in the code of the agent.

## 🆘 Houston, we have a problem

| Symptom | Where to look first |
|---------|---------------------|
| *Agent traces* is empty | The selected project first, and then whether the agent sends any trace at all |
| The experiment exists, but only under *Experiments* | It was classified as model training. Look at its `mlflow.experimentKind` tag |
| The agent cannot reach a service that it needs | The sandbox log: a denied connection is usually the policy doing its job |
| A sandbox does not start | The OpenShell gateway, then the Agent Sandbox operator and the events of the pod |
| You want to create agents with `oc apply` | OpenShell creates them through its API or CLI. A resource made by hand skips its policy and its audit |

**Simulator:** give the agent a task that its policy makes impossible. Without asking it, find out from the records what it tried and what stopped it.

## Star charts

| Read | To learn |
|------|----------|
| [Run agents with OpenShell](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-run_agents_with_openshell) | Sandboxes, policies and identities |
| [Install OpenShell](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/install-install_and_enable_openshell) | Requirements and installation |
| [Inspect agent traces](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-agent_trace_inspection_with_mlflow) | Record, find and read a trace |
| [Agentic starter kits](https://red-hat-data-services.github.io/agentic-starter-kits/) | Agents that are ready to deploy |
| [alvarolop/rhoai-agentic](https://github.com/alvarolop/rhoai-agentic) | A complete demo: models, tools, sandbox and governance |

## Done when

- [ ] An agent finishes a task inside a sandbox
- [ ] A forbidden action is denied, and you can show the record
- [ ] You can explain one decision of the agent from its trace
- [ ] You can answer the customer question in two minutes, without notes

**Next:** 🌌 [Deep Space](../../README.md#-deep-space), or go back and show somebody else the way.
