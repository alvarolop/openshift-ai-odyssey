# 🌊 Mission 8 · Neptune: AgentOps with OpenShell

> [!NOTE]
> **Did you know?** Neptune was found with mathematics before anyone recognised it through a telescope. Uranus was not moving as expected, so astronomers calculated what was pulling it. In 1846 they found Neptune within one degree of the prediction.

## Why it matters

An agent that writes and runs code is a program that nobody reviewed, with your credentials. AgentOps is about running it anyway, safely: in a sandbox, with its own identity, with access only to what it needs, and with a record of every step. This is the newest part of the route and the one customers ask about most.

> [!WARNING]
> OpenShell is a **Technology Preview** in OpenShift AI 3.6: learn it and show it, but do not promise it for production. Running its sandboxes in Kata virtual machines is still experimental.

**Before you launch:** [Uranus](../07-uranus/README.md) is done, and you have a model behind [Jupiter](../05-jupiter/README.md).

## What you should be able to explain

- What can go wrong when an agent runs code, with three examples
- What each layer does: OpenShell decides what the agent may touch, Agent Sandbox creates the pod, and Kata puts it in a virtual machine
- How an agent can use a model without ever seeing the API key
- Why an agent needs its own identity, different from the user's
- What a trace shows that a log does not

## Your challenge

### Platform crew ⚙️

1. Install OpenShell, with users who log in through your identity provider.
2. Write a policy that allows the model and one website, and nothing else.
3. Show where every allowed and denied action is recorded.

### App crew 💻

1. Create a sandbox with a coding agent and give it a small task.
2. Ask it to print its API key. What does it find?
3. Ask it to download something from a website that is not allowed.

### Together 🤝

Agree on an answer for this customer: *"Our developers already run coding agents on their laptops. Why should we move them to the platform?"*

## 📡 Telemetry

**The question to answer:** what did the agent do, and why?

| Signal | Where | What it tells you |
|--------|-------|-------------------|
| Traces: prompts, tool calls and duration of each step | **Observe & monitor**, *Agent traces* (MLflow) | Why the agent took that decision, and where the time went |
| Allowed and denied actions | OpenShell dashboard, or `openshell logs <agent> --source sandbox` | What it tried to do, even if it failed |
| Tokens per agent | The *Usage* dashboard from Jupiter, with one subscription per agent | What each agent costs |

A trace needs help from your application: if the agent is not instrumented, there is nothing to see.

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
