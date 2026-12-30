# 🟠 Mission 2 · Venus: GPU as a Service

> [!NOTE]
> **Did you know?** Venus takes 243 days to turn once, but its highest clouds [circle the planet in about four](https://www.esa.int/Science_Exploration/Space_Science/Chasing_clouds_on_Venus).

## Why it matters

GPUs are the most expensive part of the platform. The usual problem is not that there are too few, but that one team holds them while another one waits. Here you learn to offer GPUs as a shared service: people ask for one, and the platform decides who goes first.

**Before you launch:** [Mercury](../01-mercury/README.md) is done. For real GPUs, check your AWS quota first. Without quota, the [fake GPU operator](https://github.com/run-ai/fake-gpu-operator) lets you practise scheduling and quotas, but it cannot run a model.

## What you should be able to explain

- How a GPU becomes visible to a pod: node discovery, driver, and device plugin or DRA
- The difference between time slicing, MIG and a whole GPU, and which cards support MIG
- What a hardware profile gives to the user, and what it hides
- How Kueue shares GPUs: quotas, borrowing, priorities and preemption
- Why a workbench and a training job should not share the same queue rules

## Your challenge

### ⚙️ Platform crew leads

1. **Add a GPU.** Bring in a GPU node and make its card available to workloads.
2. **Offer it to users.** Create a hardware profile, so nobody has to know the node.
3. **Share it with queues.** Model serving owns the GPU; batch jobs borrow it while it is idle.

### 💻 App crew helps

1. **Run something on the GPU.** Pick the hardware profile and check that you can see the card.
2. **Ask for too much.** Fill the queue. What does a person see while waiting?

### Together 🤝

Agree on an answer for this customer: *"We bought eight GPUs. Every team says it has none, and the dashboard says they are 20 % busy. What do we do?"*

## 📡 Telemetry

**Measure it: Are we using the GPUs we pay for?** Compare who has reserved a GPU with who is really using it.

| Signal | Where | What it tells you |
|--------|-------|-------------------|
| Quota, borrowing and pending workloads | OpenShift AI dashboard, **Infrastructure**, *Cluster queue utilization* | Whether teams wait because GPUs are full or because the quotas are wrong |
| GPU utilization per project | **Observe & monitor**, *Cluster* | Who has the GPUs, and who uses them |
| Tensor activity, memory bandwidth and power | NVIDIA DCGM metrics in Prometheus | Whether a busy GPU does useful work |

Beware: GPU utilization only says that *something* was running. GPU memory misleads too, because vLLM reserves most of it at the start.

## 🧭 Not sure where to start?

Try it on your own first. If you are stuck or short of time, these hints name the objects to look for. The documentation tells you the rest.

1. **Add the node.** Copy a `MachineSet` of your cluster, and change its name and its instance type. On AWS, a `g6.2xlarge` has one NVIDIA L4.
2. **Make the card visible.** Install the Node Feature Discovery Operator and create a `NodeFeatureDiscovery`. Then install the NVIDIA GPU Operator and create a `ClusterPolicy`. The node must end up offering `nvidia.com/gpu`.
3. **Create the hardware profile.** In the dashboard: **Settings** > **Environment setup** > **Hardware profiles**. If the node has a taint, the profile needs the toleration.
4. **Create the queues.** Install the Red Hat build of Kueue Operator and set `kueue` to `Unmanaged` in the `DataScienceCluster`. You need a `ResourceFlavor`, two `ClusterQueue` objects in the same cohort, and a `LocalQueue` in each project.
5. **Check it as a user.** Run `nvidia-smi` in the terminal of a workbench. Then ask for too much and read the `Workload` object.

## 🆘 Houston, we have a problem

| Symptom | Where to look first |
|---------|---------------------|
| The node does not offer `nvidia.com/gpu` | Node Feature Discovery labels first, then the pods of the NVIDIA GPU Operator. If you use DRA, the GPU is not listed there at all |
| The GPU machine never appears | The AWS quota for that instance family, in that region |
| A workload is rejected when you create it | The project is managed by Kueue and the workload has no queue. Check the `kueue.x-k8s.io/queue-name` label |
| A workload waits forever | `oc describe workload`: the conditions say whether it lacks quota or its queue does not exist |
| Kueue ignores a project | The `kueue.openshift.io/managed=true` label on the namespace |

**Simulator:** ask for more GPUs than the queue has. Find the reason in the `Workload` object, then tell apart "waiting for its turn" and "will never run".

## Star charts

| Read | To learn |
|------|----------|
| [GPU as a Service with Kueue](https://developers.redhat.com/articles/2026/06/29/implement-gpu-as-a-service-kueue) | The whole pattern, from quotas to MIG |
| [Hardware profiles and accelerators](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/configure-header_set_up_hardware_profiles_and_accelerators) | How to offer hardware to users |
| [Manage workloads at scale](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/administer-managing_workloads_with_kueue) | How Kueue fits into OpenShift AI, and its restrictions |
| [Observability dashboards](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/observe-observability_dashboards) | What each built-in dashboard shows |
| `rhoai-gitops` notes on [MIG](https://github.com/alvarolop/rhoai-gitops/blob/main/docs/gpu-mig.md) and [DRA](https://github.com/alvarolop/rhoai-gitops/blob/main/docs/gpu-dra.md) | Two ways to split and request GPUs |

## Done when

- [ ] A workload gets a GPU through a hardware profile
- [ ] You have seen a workload wait in a queue, and later run
- [ ] You can show who is using the GPUs right now
- [ ] You can answer the customer question in two minutes, without notes

**Next:** 🌍 [Earth](../03-earth/README.md).
