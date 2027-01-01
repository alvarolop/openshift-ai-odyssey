# 🟠 Mission 2 · Venus: GPU as a Service

> [!NOTE]
> **Did you know?** Venus takes 243 days to turn once, but its highest clouds [circle the planet in about four](https://www.esa.int/Science_Exploration/Space_Science/Chasing_clouds_on_Venus).

## Why it matters

GPUs are expensive, and often one team holds them while another one waits. Here you learn to offer them as a shared service.

For one team, that is enough. When several teams share the GPUs, you also need a queue.

**Before you launch:** [Mercury](../01-mercury/README.md) is done. For real GPUs, check your AWS quota first. Without quota, the [fake GPU operator](https://github.com/run-ai/fake-gpu-operator) lets you practise scheduling and quotas, but it cannot run a model.

## What you should be able to explain

- How a GPU becomes visible to a pod: node discovery, driver, and device plugin or DRA
- The difference between time slicing, MIG and a whole GPU, and which cards support MIG
- What a hardware profile gives to the user, and what it hides
- When it is enough to have GPUs, and when you also need a queue

For the extended mission:

- How Kueue shares GPUs: quotas, borrowing, priorities and preemption
- Why a workbench and a training job should not share the same queue rules

## With or without a queue?

Both work. You can start without a queue, and add one when several teams want the same GPUs.

| | Without a queue | With a queue (Kueue) |
|---|---|---|
| **Who gets the GPU** | Whoever asks first | Whoever has quota or priority |
| **When all are taken** | The pod stays `Pending` | The workload waits for its turn |
| **Idle GPUs of another team** | Nobody lends them | You can borrow them, and their owner can take them back |
| **Good for** | One team, or a first test | Several teams in production |

## Your challenge

### ⚙️ Platform crew leads

1. **Add a GPU node.** Let Node Feature Discovery (NFD) find the card.
2. **Install the GPU operator.** The one from NVIDIA makes the card ready to use.
3. **Create a hardware profile.** Users choose it from a list, without knowing the node.

### 💻 App crew helps

1. **Run something on the GPU.** Launch the small test container from NVIDIA, and find the card in its log.
2. **Ask for too much.** Use all the GPUs and ask for one more. What do you see?

**Extended mission: Share GPUs with queues.** Model serving owns them, and batch jobs borrow the idle ones. You will need it in production.

### Together 🤝

Agree on an answer for this customer: *"We bought eight GPUs. Every team says it has none, and the dashboard says they are 20 % busy. What do we do?"*

## 📡 Telemetry

**Measure it: Are we using the GPUs we pay for?** Compare who has reserved a GPU with who is really using it.

| Signal | Where | What it tells you |
|--------|-------|-------------------|
| Quota, borrowing and pending workloads *(only with queues)* | OpenShift AI dashboard, **Infrastructure**, *Cluster queue utilization* | Whether teams wait because GPUs are full or because the quotas are wrong |
| GPU utilization per project | **Observe & monitor**, *Cluster* | Who has the GPUs, and who uses them |
| Tensor activity, memory bandwidth and power | NVIDIA DCGM metrics in Prometheus | Whether a busy GPU does useful work |

Beware: GPU utilization only says that *something* was running. GPU memory misleads too, because vLLM reserves most of it at the start.

## 🧭 Not sure where to start?

Try it on your own first. If you are stuck or short of time, these hints name the objects to look for. The documentation tells you the rest.

1. **Add the node.** Copy a `MachineSet` of your cluster, and change its name and its instance type. On AWS, a `g6.2xlarge` has one NVIDIA L4. Then install the Node Feature Discovery Operator and create a `NodeFeatureDiscovery`.
2. **Install the NVIDIA GPU Operator.** Create a `ClusterPolicy` with the default values, and wait: the driver takes some minutes. The node must end up offering `nvidia.com/gpu`.
3. **Create the hardware profile.** In the dashboard: **Settings** > **Environment setup** > **Hardware profiles**. If the node has a taint, the profile needs the toleration.
4. **Run the test.** Create a pod with the image `nvcr.io/nvidia/k8s/cuda-sample:vectoradd-cuda12.5.0-ubi8`, the command `nvidia-smi` and a limit of `nvidia.com/gpu: 1`. If the node has a taint, the pod needs the toleration too. It ends in seconds and gives the GPU back.
5. **Ask for too much.** Use `sleep` as the command, so the pod keeps the GPU. Start another one, and read the events of the pod that waits.
6. **Extended mission: the queues.** Install the Red Hat build of Kueue Operator and set `kueue` to `Unmanaged` in the `DataScienceCluster`. You need a `ResourceFlavor`, two `ClusterQueue` objects in the same cohort, and a `LocalQueue` in each project.

> [!NOTE]
> **Free the GPU.** When everything works, delete the test pods. A pod that keeps the GPU leaves none for the first model on Earth.

> [!CAUTION]
> A GPU node costs money while it exists, even if nobody uses it. When you stop for the day, scale its `MachineSet` to `0`. Scale it to `1` again for Earth.

## 🆘 Houston, we have a problem

| Symptom | Where to look first |
|---------|---------------------|
| The node does not offer `nvidia.com/gpu` | Node Feature Discovery labels first, then the pods of the NVIDIA GPU Operator. If you use DRA, the GPU is not listed there at all |
| The GPU machine never appears | The AWS quota for that instance family, in that region |
| A pod stays `Pending` with `Insufficient nvidia.com/gpu` | Who is using the GPUs now, and whether the hardware profile asks for more than a node has |
| With queues: a workload is rejected when you create it | The project is managed by Kueue and the workload has no queue. Check the `kueue.x-k8s.io/queue-name` label |
| With queues: a workload waits forever | `oc describe workload`: the conditions say whether it lacks quota or its queue does not exist |
| With queues: Kueue ignores a project | The `kueue.openshift.io/managed=true` label on the namespace |

**Simulator:** ask for more GPUs than any node has. Find the event that explains it, and tell apart "waiting for its turn" and "will never run". With queues, the reason is in the `Workload` object.

## Star charts

| Read | To learn |
|------|----------|
| [GPU as a Service with Kueue](https://developers.redhat.com/articles/2026/06/29/implement-gpu-as-a-service-kueue) | The whole pattern, from quotas to MIG |
| [NVIDIA GPU Operator on OpenShift](https://docs.nvidia.com/datacenter/cloud-native/openshift/latest/install-gpu-ocp.html) | How to install it, and the test container |
| [Hardware profiles and accelerators](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/configure-header_set_up_hardware_profiles_and_accelerators) | How to offer hardware to users |
| [Manage workloads at scale](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/administer-managing_workloads_with_kueue) | How Kueue fits into OpenShift AI, and its restrictions |
| [Observability dashboards](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/observe-observability_dashboards) | What each built-in dashboard shows |
| `rhoai-gitops` notes on [MIG](https://github.com/alvarolop/rhoai-gitops/blob/main/docs/gpu-mig.md) and [DRA](https://github.com/alvarolop/rhoai-gitops/blob/main/docs/gpu-dra.md) | Two ways to split and request GPUs |

## Done when

- [ ] The log of the test container shows your card
- [ ] The hardware profile is in the list of the dashboard, ready for Earth
- [ ] You have seen a workload wait for a GPU, and can explain why
- [ ] *(Extended mission)* A workload waits in a queue, and runs later
- [ ] You can show who is using the GPUs right now
- [ ] You can answer the customer question in two minutes, without notes

**Next:** 🌍 [Earth](../03-earth/README.md).
