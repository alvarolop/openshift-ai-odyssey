# Red Hat OpenShift AI Odyssey

A direction for learning Red Hat OpenShift AI when you do not have much time. 🚀

**[Open the interactive map](https://alvarolop.github.io/openshift-ai-odyssey/)** and color it as you go. It shows the same missions as this repository.

![Map of the route, from the Sun (OpenShift) to Neptune (AgentOps)](docs/images/rhoai-learning-path.svg)

This is not a course or a step-by-step tutorial: good ones already exist, and each mission links to them. The Odyssey tells you **what is worth learning, in which order, and how to know that you have learned it**.

## Choose your crew

| Crew | You come from | You lead |
|------|---------------|----------|
| ⚙️ **Platform crew** | Infrastructure, OpenShift, operations | The inner system, from the Sun to Mars |
| 💻 **App crew** | Development, integration, data science | The outer system, from Jupiter to Neptune |

**With a partner:** find somebody from the other crew. Each one does their half, and then you explain it to each other.
**Flying solo:** start with your own half of each mission, then try the other one.

## How a mission works

Each mission fits on one page and has the same parts. The Sun is shorter, because it is only the starting point:

- **What you should be able to explain:** if you already can, skip the mission.
- **Your challenge:** goals without the commands. Finding the way is how you learn it.
- **Together:** a real customer question to answer in two minutes.
- 📡 **Telemetry:** on the four planets with a satellite, which signals to watch and the question they answer.
- 🆘 **Houston, we have a problem:** typical failures and where to look first, plus a simulator where you break something on purpose.
- **Star charts:** what to read, and examples to copy from.

## The route

> [!IMPORTANT]
> **Red Hatters:** get your AWS credentials from the [Red Hat Demo Platform](https://catalog.demo.redhat.com/catalog?item=babylon-catalog-prod/sandboxes-gpte.sandbox-open.prod&utm_source=webapp&utm_medium=share-link): order **Red Hat Open Environments** > **AWS Blank Open Environment**. Then install OpenShift on that account with [alvarolop/ocp-on-aws](https://github.com/alvarolop/ocp-on-aws). Short of time? Order an [OpenShift cluster that is already installed](https://catalog.demo.redhat.com/catalog/babylon-catalog-prod?item=babylon-catalog-prod/published.ocp4-cluster.prod&utm_source=webapp&utm_medium=share-link). The [Sun mission](missions/00-sun/README.md) has the steps.

### Inner system · the platform crew leads

| Stop | Mission | You learn to |
|------|---------|--------------|
| ☀️ Sun | [OpenShift cluster](missions/00-sun/README.md) | Get a healthy cluster, and prove that it is |
| ⚪ 1 · Mercury | [OpenShift AI, ready to use](missions/01-mercury/README.md) | Install the platform and give a user a place to work |
| 🟠 2 · Venus 🛰️ | [GPU as a Service](missions/02-venus/README.md) | Share GPUs between teams |
| 🌍 3 · Earth | [AI inference, on CPU or GPU](missions/03-earth/README.md) | Serve a model on the right hardware |
| 🌙 Moon | [Validated models](missions/03a-moon/README.md) *(optional)* | Choose a model with data |
| 🔴 4 · Mars 🛰️ | [Distributed inference](missions/04-mars/README.md) | Serve many users with llm-d |

### ☄️ Asteroid belt · checkpoint

Cross it when a model answers requests and you can say why it is fast or slow. From here on, the work is about what you build on top. No GPU? You can still cross with a small model on CPU.

### Outer system · the app crew leads

| Stop | Mission | You learn to |
|------|---------|--------------|
| 🟤 5 · Jupiter 🛰️ | [Models as a Service](missions/05-jupiter/README.md) | Offer models as an API, with keys and limits |
| 🛡️ Ganymede | [Guardrails](missions/05a-ganymede/README.md) *(optional)* | Protect what goes in and what comes out |
| 🪐 6 · Saturn | [MLOps and training](missions/06-saturn/README.md) | Make a model repeatable and traceable |
| 🟡 Titan | [Evaluation](missions/06a-titan/README.md) *(optional)* | Decide with numbers if a model can go out |
| 🔵 7 · Uranus | [Agentic AI with OGX and MCP](missions/07-uranus/README.md) | Give a model knowledge and tools |
| 🌊 8 · Neptune 🛰️ | [AgentOps with OpenShell](missions/08-neptune/README.md) | Run agents safely, and know what they did |

🛰️ = telemetry stop

## 🌌 Deep Space

For when you have finished the route, or when a customer asks:

| Topic | Start here |
|-------|------------|
| Registries | [Set up model registries](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/administer-set_up_model_registries) |
| Predictive AI | [Fraud detection tutorial](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/get_started-learn_openshift_ai_through_a_fraud_detection_example), then [bias and drift with TrustyAI](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/observe-monitor_model_performance_and_fairness) |
| AutoML and AutoRAG | [Notes on AutoML in `rhoai-gitops`](https://github.com/alvarolop/rhoai-gitops/blob/main/docs/training-options.md) and the [release notes](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/whats_new-red_hat_openshift_ai_3_6_release_notes) |
| Feature Store | [Set up the Feature Store](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-set_up_feature_store) |
| Disconnected | [Install OpenShift AI in disconnected environments](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/install-rhoai_3_install_and_deploy_openshift_ai_in_disconnected_environments) |

## Versions

Written for **OpenShift 4.22** and **OpenShift AI 3.6** ([documentation](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6)). Previews are marked as such in each mission; check the [release notes](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/whats_new-red_hat_openshift_ai_3_6_release_notes) before you promise anything to a customer.

The examples come from four repositories: [ocp-on-aws](https://github.com/alvarolop/ocp-on-aws) (cluster), [rhoai-gitops](https://github.com/alvarolop/rhoai-gitops) (platform), [rhoai-serving](https://github.com/alvarolop/rhoai-serving) (models) and [rhoai-agentic](https://github.com/alvarolop/rhoai-agentic) (agents).

To change a mission or the site, read [CONTRIBUTING.md](CONTRIBUTING.md).
