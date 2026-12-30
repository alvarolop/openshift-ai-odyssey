# 🟠 Mission 2 · Venus: GPU as a Service

> [!NOTE]
> **Did you know?** A day on Venus is longer than its year, and it spins backwards, so the Sun rises in the west. At about 465 °C it is hotter than Mercury, although it is almost twice as far from the Sun.

## Why it matters

GPUs are the most expensive part of the platform, and the usual problem is not that there are too few: it is that one team holds them while another one waits. GPU as a Service means that people ask for a type of hardware and the platform decides who gets it, when, and who gives it back. Many customers start their OpenShift AI conversation right here.

**Before you launch:** [Mercury](../01-mercury/README.md) is done. For real GPUs, check your AWS quota first. Without quota, the [fake GPU operator](https://github.com/run-ai/fake-gpu-operator) lets you practise scheduling and quotas, but it cannot run a model.

## What you should be able to explain

- How a GPU becomes visible to a pod: node discovery, driver, and device plugin or DRA
- The difference between time slicing, MIG and a whole GPU, and which cards support MIG
- What a hardware profile gives to the user, and what it hides
- How Kueue shares GPUs: quotas, borrowing, priorities and preemption
- Why a workbench and a training job should not share the same queue rules

## Your challenge

### Platform crew ⚙️

1. Add a GPU node and make its GPU available to workloads.
2. Offer it through a hardware profile, so that nobody needs to know the node name.
3. Create two queues that share the GPU: model serving owns it, and batch work borrows it while it is idle.

### App crew 💻

1. Start a workload with the GPU profile and confirm that it sees the card.
2. Fill the queue with batch work, then ask for the GPU for a model. Who wins, and what happens to the other one?
3. Describe what a data scientist sees while waiting.

### Together 🤝

Agree on an answer for this customer: *"We bought eight GPUs. Every team says it has none, and the dashboard says they are 20 % busy. What do we do?"*

## 📡 Telemetry

**The question to answer:** are we using the GPUs we pay for?

| Signal | Where | What it tells you |
|--------|-------|-------------------|
| Quota, borrowing and pending workloads | OpenShift AI dashboard, **Infrastructure**, *Cluster queue utilization* | Whether teams wait because GPUs are full or because the quotas are wrong |
| GPU utilization per project | **Observe & monitor**, *Cluster* | Who has the GPUs, and who uses them |
| Tensor activity, memory bandwidth and power | NVIDIA DCGM metrics in Prometheus | Whether a busy GPU does useful work |

Beware: GPU utilization only says that *something* was running. GPU memory misleads too, because vLLM reserves most of it at the start.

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
