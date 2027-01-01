# 🎓 Ganymede: training jobs *(optional, orbits Jupiter)*

> [!NOTE]
> **Did you know?** Ganymede is [the only moon known to have its own magnetic field](https://science.nasa.gov/jupiter/jupiter-moons/ganymede/).

## Why it matters

A notebook is fine to train a small model. When the training grows, it needs its own pods, and maybe more than one.

Here you train the fraud model again, this time as a job of OpenShift. It is small on purpose: with one CPU, it trains in about a minute. You learn how a job works, and a bigger model only changes the numbers.

**Before you launch:** [Jupiter](../05-jupiter/README.md) is done. You need its workbench and its bucket, and no GPU.

## What you should be able to explain

- When a training should leave the notebook
- What a `TrainJob` is, and what the runtime gives to it
- Why two pods are not always twice as fast

## Your challenge

### 💻 App crew leads

1. **Train in a job.** Send the fraud model to the cluster from your notebook, in one pod.
2. **Share the work.** Train it again with two pods. Was it faster? Why?

### ⚙️ Platform crew helps

1. **Turn on the trainer.** Check that OpenShift AI offers its training runtimes.
2. **Follow the job.** Find what a `TrainJob` creates, until you reach the pods.

**Extended mission: Say "not yet" to fine-tuning.** Three customers want to train a language model. Who really needs it? You only need paper.

### Together 🤝

Agree on an answer for this customer: *"Our training takes all night in a notebook, and sometimes it stops. What can we do?"*

## 🧭 Not sure where to start?

Try it on your own first. If you are stuck or short of time, these hints name the objects to look for. The documentation tells you the rest.

1. **Turn on the trainer.** Set `trainer` to `Managed` in the `DataScienceCluster`. It needs the JobSet Operator. Then look at `oc get clustertrainingruntime`.
2. **Put the data in the bucket.** The job cannot see the files of your workbench. Upload `train.csv` and `test.csv` to a folder called `data`, in the bucket of the models. The notebook that saves the model has a function to upload a folder.
3. **Send the job.** The repository of the tutorial has a notebook for it: `7_distributed_training_kfto.ipynb`. It asks for your token: delete it from the notebook when you finish. Change `num_nodes` to use one pod or two. The first time, most of the wait is the download of the image.
4. **Follow it.** A `TrainJob` creates a `JobSet`, and the `JobSet` creates the pods. To compare the two trainings, look at the time of each epoch in the log, and not at the total.
5. **Extended mission.** One customer wants answers about the prices of this week. Another wants shorter answers. The third one wants to sort thousands of tickets with its own codes. Try the cheapest option first: a better prompt, then their documents, and only then fine-tuning.

## 🆘 Houston, we have a problem

| Symptom | Where to look first |
|---------|---------------------|
| The trainer component is not ready | The JobSet operator, and its `JobSetOperator` resource called `cluster` |
| The notebook cannot create the job | The address of the API and your token: it expires. Also your permissions in the project |
| The job starts, but it cannot read the data | The names in the bucket: `data/train.csv` and `data/test.csv` |
| The job finishes, but there is no new model in the bucket | The log: an error while it saves the model does not stop the job. If `onnxscript` is missing, add it to `packages_to_install` |
| The `TrainJob` exists, but it has no pods | Does your project use the queues from Venus? Then look at its `Workload`: queue name and quota |

**Simulator:** delete one of the two pods in the middle of a training. Does it continue, or does it start again? What does that cost in a job of two days?

## Star charts

| Read | To learn |
|------|----------|
| [Run a distributed workload](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/get_started-t_fdt_distributed_workloads) | This part of the fraud tutorial |
| [Training runtimes](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-training_runtimes) | What the platform prepares for you |
| [Training options in `rhoai-gitops`](https://github.com/alvarolop/rhoai-gitops/blob/main/docs/training-options.md) | Which tool to use for what |

**For another day:** [continue after a failure](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-configuring_model_checkpointing_for_distributed_training_with_kubeflow_trainerv2) or [fine-tune a language model](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-fine_tuning_with_trainerv2). You do not need them to start.

## Done when

- [ ] The fraud model was trained in a job, outside the notebook
- [ ] You compared one pod with two
- [ ] You can answer the customer question in two minutes, without notes

**Next:** 🪐 [Saturn](../06-saturn/README.md).
