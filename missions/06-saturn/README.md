# 🪐 Mission 6 · Saturn: MLOps and training

> [!NOTE]
> **Did you know?** The Cassini mission completed almost 300 orbits of Saturn, ran 2.5 million commands and [collected 635 GB of data](https://science.nasa.gov/resource/cassini-huygens-by-the-numbers/).

## Why it matters

A notebook that works is not a process. MLOps makes the same result repeatable: the data, the code, the parameters and the model are recorded, and anybody can run it again. Training is one step of that loop. Many customers will never train a large model, but almost all of them need to know which version is in production and where it came from.

**Before you launch:** [Mercury](../01-mercury/README.md) is done and you have S3-compatible storage. A GPU helps with training, but the pipeline half runs on CPU.

## What you should be able to explain

- What belongs in a notebook, and what belongs in a pipeline
- What an experiment, a run and a registered model are
- When to change the prompt, when to add your data with RAG, and when to fine-tune
- What a `TrainJob` needs from the platform, and why checkpoints matter
- How a model gets from an experiment to an endpoint, and who approves it

## Your challenge

### Platform crew ⚙️

1. Give the project a pipeline server, MLflow and a model registry.
2. Enable Kubeflow Trainer and send its jobs to the batch queue from [Venus](../02-venus/README.md).
3. Decide where artifacts live, and for how long.

### App crew 💻

1. Turn a notebook into a pipeline with at least two steps.
2. Run it twice with different parameters and compare the runs in MLflow.
3. Register the better model and deploy it from the registry.
4. Fine-tune a small model with a `TrainJob`. *(optional)*

### Together 🤝

Agree on an answer for this customer: *"The data scientist who built our model has left. Can we still retrain it?"*

## 🆘 Houston, we have a problem

| Symptom | Where to look first |
|---------|---------------------|
| The pipeline server does not start | The conditions of its `DataSciencePipelinesApplication`: usually wrong storage credentials or an untrusted certificate |
| You typed the wrong bucket | You cannot edit it. Delete the pipeline server and create it again |
| The route of the pipeline server is not created | The length of the project name: keep it under 40 characters |
| An MLflow experiment is missing | The selected project: each one is a separate MLflow workspace |
| The trainer component is not ready | The JobSet operator, and its `JobSetOperator` resource called `cluster` |
| A `TrainJob` never starts | Its Kueue workload: quota, queue name and priority |

**Simulator:** make the second step of your pipeline fail. Your partner must find the cause from the dashboard, without opening your code.

## Star charts

| Read | To learn |
|------|----------|
| [Fraud detection tutorial](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/get_started-learn_openshift_ai_through_a_fraud_detection_example) | The whole loop, step by step |
| [Configure pipeline servers](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-configuring_pipeline_servers) and [troubleshoot them](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-troubleshoot_pipeline_execution_issues) | Storage, database and common errors |
| [Track experiments with MLflow](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-experiment_tracking_with_mlflow) | Runs, metrics and permissions |
| [Register, version and govern models](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-header_rhoai_3_register_version_govern_and_discover_models) | The model registry |
| [Distribute workloads](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-header_rhoai_3_distribute_workloads) | `TrainJob`, Ray and checkpoints |
| [Training options in `rhoai-gitops`](https://github.com/alvarolop/rhoai-gitops/blob/main/docs/training-options.md) | Which tool to use for what |

## Done when

- [ ] A pipeline runs from start to end without a notebook open
- [ ] MLflow shows two runs, and you can say why one is better
- [ ] The deployed model can be traced back to the run that made it
- [ ] You can answer the customer question in two minutes, without notes

**Next:** 🟡 [Titan](../06a-titan/README.md) *(optional)* or 🔵 [Uranus](../07-uranus/README.md).
