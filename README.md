# Red Hat OpenShift AI Odyssey

A direction for learning Red Hat OpenShift AI when you do not have much time. 🚀

**[Open the interactive map](https://alvarolop.github.io/openshift-ai-odyssey/)** and color it as you go. It shows the same missions as this repository.

[![Map of the route, from the Sun (OpenShift) to Neptune (AgentOps)](https://alvarolop.github.io/openshift-ai-odyssey/site/map.png)](https://alvarolop.github.io/openshift-ai-odyssey/)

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
- 🚀 **Extended mission:** an extra for when you want more. It does not count for your progress. Space agencies use this name for the work that a probe does after it has met its goals.
- **Together:** a real customer question to answer in two minutes.
- 📡 **Telemetry:** on the three planets with a satellite, which signals to watch and the question they answer.
- 🧭 **Not sure where to start?** A few hints for when you are stuck or short of time.
- **Solution:** a few missions have a `solution` folder with files and commands to copy. Open it only when you need it. For big installations, follow the official documentation.
- 🆘 **Houston, we have a problem:** typical failures and where to look first, plus a simulator where you break something on purpose.
- **Star charts:** what to read, and examples to copy from.

## The route

### Inner system · the platform crew leads

| Stop | Mission | You learn to |
|------|---------|--------------|
| ☀️ Sun | [OpenShift cluster](missions/00-sun/README.md) | Get a healthy cluster, and prove that it is |
| ⚪ 1 · Mercury | [OpenShift AI, ready to use](missions/01-mercury/README.md) | Install the platform and give a user a place to work |
| 🟠 2 · Venus 🛰️ | [GPU as a Service](missions/02-venus/README.md) | Share GPUs between teams |
| 🌍 3 · Earth | [AI inference, on CPU or GPU](missions/03-earth/README.md) | Serve a model on the right hardware |
| 🌙 Moon | [Validated models](missions/03a-moon/README.md) *(optional)* | Choose a model with data |
| 🔴 4 · Mars 🛰️ | [Models as a Service](missions/04-mars/README.md) | Offer models as an API, with keys and limits |
| 🛡️ Phobos | [Guardrails](missions/04a-phobos/README.md) *(optional)* | Protect what goes in and what comes out |
| 🚦 Deimos | [Smart routing with llm-d](missions/04b-deimos/README.md) *(optional)* | Serve many users with two copies that reuse their cache |

### ☄️ Asteroid belt · checkpoint

Cross it when people outside the cluster can use your model, each team with its own key. Until here, you served models that others had made. From here on, you make your own and build on top. No GPU? You can still cross with a small model on CPU.

### Outer system · the app crew leads

| Stop | Mission | You learn to |
|------|---------|--------------|
| 🟤 5 · Jupiter | [Pipelines and MLflow](missions/05-jupiter/README.md) | Turn a notebook into a process that anybody can repeat |
| 🎓 Ganymede | [Training jobs](missions/05a-ganymede/README.md) *(optional)* | Train a small model outside the notebook |
| 🪐 6 · Saturn | [Evaluations](missions/06-saturn/README.md) | Decide with numbers if a model can go out |
| 🎯 Titan | [Red teaming](missions/06a-titan/README.md) *(optional)* | Attack your model before somebody else does |
| 🔵 7 · Uranus | [An agent for your cluster](missions/07-uranus/README.md) | Give a model a tool, and a limit |
| 🚪 Titania | [MCP gateway](missions/07a-titania/README.md) *(optional)* | Decide who uses which tool |
| 🌊 8 · Neptune 🛰️ | [AgentOps with OpenShell](missions/08-neptune/README.md) | Run agents safely, and know what they did |

🛰️ = telemetry stop

## 🌌 Deep Space

For when you have finished the route, or when a customer asks:

| Topic | Start here |
|-------|------------|
| Agents in code with OGX | [Deploy an OGX server](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-activate_and_deploy_ogx_server), which needs a PostgreSQL |
| Registries | [Set up model registries](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/administer-set_up_model_registries) |
| Predictive AI in production | [Bias and drift with TrustyAI](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/observe-monitor_model_performance_and_fairness) |
| AutoML and AutoRAG | [Notes on AutoML in `rhoai-gitops`](https://github.com/alvarolop/rhoai-gitops/blob/main/docs/training-options.md) and the [release notes](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/whats_new-red_hat_openshift_ai_3_6_release_notes) |
| Feature Store | [Set up the Feature Store](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-set_up_feature_store) |
| Disconnected | [Install OpenShift AI in disconnected environments](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/install-rhoai_3_install_and_deploy_openshift_ai_in_disconnected_environments) |

## Versions

Written for **OpenShift 4.22** and **OpenShift AI 3.6** ([documentation](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6)). Previews are marked as such in each mission; check the [release notes](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/whats_new-red_hat_openshift_ai_3_6_release_notes) before you promise anything to a customer.

The examples come from four repositories: [ocp-on-aws](https://github.com/alvarolop/ocp-on-aws) (cluster), [rhoai-gitops](https://github.com/alvarolop/rhoai-gitops) (platform), [rhoai-serving](https://github.com/alvarolop/rhoai-serving) (models) and [rhoai-agentic](https://github.com/alvarolop/rhoai-agentic) (agents).

To change a mission or the site, read [CONTRIBUTING.md](CONTRIBUTING.md).
