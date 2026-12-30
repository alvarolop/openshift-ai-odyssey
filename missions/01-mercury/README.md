# ⚪ Mission 1 · Mercury: OpenShift AI, ready to use

> [!NOTE]
> **Did you know?** Mercury has almost no atmosphere, so the same spot swings between 430 °C during the day and −180 °C at night. It is also the fastest planet: it goes around the Sun in 88 Earth days.

## Why it matters

OpenShift AI is a set of components that you switch on one by one, and most of them rely on other operators. Knowing which piece depends on which is what separates a quick installation from a lost afternoon. The notebook at the end is not the goal: it is the engine test that proves dashboard, storage, images and permissions work together.

**Before you launch:** the [Sun](../00-sun/README.md) is healthy. OpenShift AI with all its dependencies needs a good amount of free memory: `rhoai-gitops` asks for about 70 Gi on the workers.

## What you should be able to explain

- What the `DataScienceCluster` and the `DSCInitialization` control
- What `Managed`, `Unmanaged` and `Removed` mean for a component
- Which extra operators you need for GPUs, queues, distributed inference and Models as a Service
- What changed in version 3 of the `DataScienceCluster` API, and what it means for your GitOps repository
- The difference between a project, a workbench and a connection

## Your challenge

### Platform crew ⚙️

1. Install OpenShift AI 3.6. By hand teaches you more; with GitOps you finish sooner. Choose one and explain why.
2. Enable only the dashboard, workbenches and model serving. You switch on the rest on the planet that needs it.
3. Decide who is an OpenShift AI administrator and who is a user.

### App crew 💻

1. Create the project `mission-control`. The next missions reuse it.
2. Start a workbench, run a notebook and save it.
3. Stop the workbench and start it again. What survived, and why?

### Together 🤝

Agree on an answer for this customer: *"What do we get with OpenShift AI that we do not get by installing the open source projects ourselves?"*

## 🆘 Houston, we have a problem

| Symptom | Where to look first |
|---------|---------------------|
| The `DataScienceCluster` does not become ready | Its status conditions: they name the component, and often the operator that is missing |
| A user gets `404: Page not found` when opening Jupyter | Whether the user belongs to a group that has access to OpenShift AI |
| A workbench does not start | The events of its pod: resources, image or storage |
| `pip` says `No matching distribution found` | The minimal images install from the Red Hat Python index, not from PyPI. The package may have another name there |
| A notebook says `No space left on device` | The size of the workbench volume |

**Simulator:** ask for a workbench with more memory than any node has. Find the event that explains why it never starts, and tell your partner how a user would see it in the dashboard.

## Star charts

| Read | To learn |
|------|----------|
| [Introduction to OpenShift AI](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/discover-rhoai_3_discover_openshift_ai) | All the pieces, on one page |
| [Install OpenShift AI](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/install-rhoai_3_install_and_deploy_openshift_ai_in_connected_environments) | Requirements, operator and components |
| [Release notes](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/whats_new-red_hat_openshift_ai_3_6_release_notes) | What is new, what is a preview and what was removed |
| [Manage and troubleshoot workbenches](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-manage_and_troubleshoot_workbenches) | Images, packages and common failures |
| [alvarolop/rhoai-gitops](https://github.com/alvarolop/rhoai-gitops) | OpenShift AI and its dependencies, installed with GitOps |

## Done when

- [ ] The `DataScienceCluster` is ready and the dashboard opens
- [ ] A user who is not an administrator can work in `mission-control`
- [ ] A notebook is still there after a restart
- [ ] You can answer the customer question in two minutes, without notes

**Next:** 🟠 [Venus](../02-venus/README.md), or 🌍 [Earth](../03-earth/README.md) if you have no GPU.
