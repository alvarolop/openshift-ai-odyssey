# 🎓 Ganymede: fine-tuning *(optional, orbits Jupiter)*

> [!NOTE]
> **Did you know?** Ganymede is [the only moon known to have its own magnetic field](https://science.nasa.gov/jupiter/jupiter-moons/ganymede/).

## Why it matters

Sooner or later, a customer wants to train a language model with their data. Here you learn when it makes sense, and what it needs.

Most of the time there is a cheaper way. A consultant who can say "not yet", and why, saves the customer a lot of money.

**Before you launch:** [Earth](../03-earth/README.md) is done. Training needs the GPU: stop `earth-model` first, and start it again when you finish.

## What you should be able to explain

- When to change the prompt, when to add your documents, and when to fine-tune
- What fine-tuning changes in a model, and what it does not teach well
- What a `TrainJob` needs from the platform: GPU, shared storage and a runtime
- Why a long training needs checkpoints

## Your challenge

### 💻 App crew leads

1. **Decide before you train.** Three customers ask for help. Who needs a better prompt, who needs documents, and who needs fine-tuning?
2. **Fine-tune a small model.** Use a public one and a small set of examples. One GPU is enough to learn.
3. **Compare before and after.** Ask both the same question. Was it worth it?

### ⚙️ Platform crew helps

1. **Prepare the training.** Enable Kubeflow Trainer, and give the project a volume that two pods can share.
2. **Test it with a tiny job.** Check that a `TrainJob` can use the GPU, before anybody waits for a real one.

**Extended mission: Use the batch queue.** Send the `TrainJob` through the queues from Venus, so that it never takes the GPU from a model in use.

### Together 🤝

Agree on an answer for this customer: *"We want to train a model with all our documents. How many GPUs do we buy?"*

## 🧭 Not sure where to start?

Try it on your own first. If you are stuck or short of time, these hints name the objects to look for. The documentation tells you the rest.

1. **Decide first.** One customer wants answers about the prices of this week. Another wants shorter answers. The third one wants to sort thousands of tickets with its own codes. For each one, ask what is wrong today. Does the model lack facts that change, or does it know them and answer in the wrong way?
2. **Turn on the trainer.** Set `trainer` to `Managed` in the `DataScienceCluster`. It needs the JobSet Operator. Then `oc get clustertrainingruntime` shows the runtimes that you can use.
3. **Test the GPU.** The documentation has a minimal `TrainJob` that only prints the name of the GPU. Change it to one node.
4. **Fine-tune.** Use the `training-hub` runtime, from a notebook. The example of the documentation asks for several GPUs: set one node and one GPU, in the settings and in the resources. Choose a model of less than one billion parameters, and only a few hundred examples.
5. **Share the files.** The notebook and the job use the same volume, from different nodes. It must be `ReadWriteMany`.
6. **Extended mission.** Add the label `kueue.x-k8s.io/queue-name` to the `TrainJob`, with the name of your batch queue.

## 🆘 Houston, we have a problem

| Symptom | Where to look first |
|---------|---------------------|
| The trainer component is not ready | The JobSet operator, and its `JobSetOperator` resource called `cluster` |
| The training pod stays `Pending` | Is `earth-model` still using the GPU? Does the job ask for more GPUs than one node has? |
| The shared volume stays `Pending`, or only one pod can use it | The storage class. Many, such as the default disks of AWS, do not support `ReadWriteMany` |
| The job stops because the GPU has no memory left | A smaller model, shorter examples, or fewer tokens for each GPU |
| A `TrainJob` never starts | The events of its pods. If you use queues, also its `Workload`: quota, queue name and priority |

**Simulator:** delete the training pod in the middle of a job. Does it continue, or does it start again? What does that cost in a job of two days?

## Star charts

| Read | To learn |
|------|----------|
| [Fine-tune with Kubeflow Trainer](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-fine_tuning_with_trainerv2) | The notebook, step by step |
| [Examples of `TrainJob`](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-trainerv2_examples) | The smallest job, and bigger ones |
| [Training runtimes](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-training_runtimes) | Which ones OpenShift AI brings |
| [Checkpoints](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-configuring_model_checkpointing_for_distributed_training_with_kubeflow_trainerv2) | How to continue after a failure |
| [Training options in `rhoai-gitops`](https://github.com/alvarolop/rhoai-gitops/blob/main/docs/training-options.md) | Which tool to use for what |

## Done when

- [ ] You can choose between prompt, documents and fine-tuning, and say why
- [ ] A `TrainJob` finished on your GPU
- [ ] You compared the model before and after
- [ ] `earth-model` is back in orbit
- [ ] You can answer the customer question in two minutes, without notes

**Next:** 🪐 [Saturn](../06-saturn/README.md).
