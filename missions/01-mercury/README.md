# ⚪ Mission 1 · Mercury: OpenShift AI, ready to use

> [!NOTE]
> **Did you know?** MESSENGER, the first spacecraft to orbit Mercury, needed [six planetary flybys](https://science.nasa.gov/mission/messenger/) before it could get there.

## Why it matters

OpenShift AI is a set of components that you switch on one by one. Here you install it, enable only the basics and start a first workbench.

Most components need other operators first. The workbench proves that everything works together.

**Before you launch:** the [Sun](../00-sun/README.md) is healthy. OpenShift AI with all its dependencies needs a good amount of free memory: `rhoai-gitops` asks for about 70 Gi on the workers.

## What you should be able to explain

- What the `DataScienceCluster` and the `DSCInitialization` control
- What `Managed`, `Unmanaged` and `Removed` mean for a component
- Which extra operators you need for GPUs, queues, distributed inference and Models as a Service
- What changed in version 3 of the `DataScienceCluster` API, and what it means for your GitOps repository
- The difference between a project, a workbench and a connection

## Your challenge

### ⚙️ Platform crew leads

1. **Install OpenShift AI.** By hand you learn more; with GitOps you finish sooner. Choose one.
2. **Enable only the basics.** Dashboard, workbenches and model serving. Later missions switch on the rest.
3. **Decide who does what.** Choose who is an administrator and who is a user.

### 💻 App crew helps

1. **Start your first workbench.** Create the project `mission-control`, and run a notebook in the workbench.
2. **Restart the workbench.** What was saved, what was lost, and why?

### Together 🤝

Agree on an answer for this customer: *"What do we get with OpenShift AI that we do not get by installing the open source projects ourselves?"*

## 🧭 Not sure where to start?

Try it on your own first. If you are stuck or short of time, these hints name the objects to look for. The documentation tells you the rest.

1. **Install the operator.** In the web console, open the software catalog, find *Red Hat OpenShift AI* and install it. Then check that there is a `DSCInitialization` object.
2. **Create the `DataScienceCluster`.** It is one object with a list of components. Set the dashboard, `workbenches` and `kserve` to `Managed`, and leave the rest as `Removed`.
3. **Set the permissions.** The object `Auth`, called `auth`, has two lists of groups: `adminGroups` and `allowedGroups`. Create the groups in OpenShift first.
4. **Open the dashboard.** Its link is in the applications menu of the web console. Create the project and a workbench with a minimal image: it is small and starts sooner.
5. **Prepare the restart.** Save a file and install a package with `pip`. Stop the workbench, start it again and look for both.

In a hurry? `rhoai-gitops` does the first three for you. Open the objects that it creates and find these same fields.

## 🆘 Houston, we have a problem

| Symptom | Where to look first |
|---------|---------------------|
| The `DataScienceCluster` does not become ready | Its status conditions: they name the component, and often the operator that is missing |
| A workbench does not start | The events of its pod: resources, image or storage |
| `pip` says `No matching distribution found` | The minimal images install from the Red Hat Python index, not from PyPI. The package may have another name there |
| A workbench says `No space left on device` | The size of the workbench volume |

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
- [ ] Your notebook is still there after you restart the workbench
- [ ] You can answer the customer question in two minutes, without notes

**Next:** 🟠 [Venus](../02-venus/README.md), or 🌍 [Earth](../03-earth/README.md) if you have no GPU.
