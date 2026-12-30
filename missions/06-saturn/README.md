# 🪐 Mission 6 · Saturn: MLOps and training

> [!NOTE]
> **Did you know?** The Cassini mission completed almost 300 orbits of Saturn, ran 2.5 million commands and [collected 635 GB of data](https://science.nasa.gov/resource/cassini-huygens-by-the-numbers/).

## Why it matters

A notebook that works is not yet a process. MLOps records the data, the code, the settings and the model, so anybody can repeat the result. Here you automate that path, from an experiment to a model in production.

**Before you launch:** [Mercury](../01-mercury/README.md) is done and you have S3-compatible storage. A GPU helps with training, but the pipeline half runs on CPU.

## What you should be able to explain

- What belongs in a notebook, and what belongs in a pipeline
- What an experiment, a run and a registered model are
- When to change the prompt, when to add your data with RAG, and when to fine-tune
- What a `TrainJob` needs from the platform, and why checkpoints matter
- How a model gets from an experiment to an endpoint, and who approves it

## Your challenge

### 💻 App crew leads

1. **Build a pipeline.** Turn a notebook into at least two automatic steps.
2. **Compare two runs.** Change a setting, run it again and compare both in MLflow.
3. **Register and deploy.** Save the better model in the registry and deploy it from there.

### ⚙️ Platform crew helps

1. **Prepare the tools.** Give the project a pipeline server, MLflow and a model registry.
2. **Prepare the training.** Enable Kubeflow Trainer and check that a small `TrainJob` can run.

**Extended mission: Fine-tune a small model.** Use a `TrainJob`. If you have the queues from Venus, send it through the batch queue.

### Together 🤝

Agree on an answer for this customer: *"The data scientist who built our model has left. Can we still retrain it?"*

## 🧭 Not sure where to start?

Try it on your own first. If you are stuck or short of time, these hints name the objects to look for. The documentation tells you the rest.

1. **Turn on the components.** In the `DataScienceCluster`: `aipipelines`, `mlflowoperator`, `aiHub` and `trainer`. The last one needs the JobSet Operator. Then create an `MLflow` and a `ModelRegistry` object.
2. **Create the pipeline server.** In your project, open the **Pipelines** tab and configure it. It asks for an S3 bucket and its keys.
3. **Write the pipeline.** With the Kubeflow Pipelines SDK, each step is a Python function. Compile it to YAML and import it in the dashboard. Two steps are enough: prepare the data and train.
4. **Record the runs.** Log the settings and the results with the MLflow SDK. You will find them in **Develop & train** > **Experiments**, inside your project.
5. **Close the loop.** Register the better model, and deploy it from the registry and not from the notebook.
6. **Extended mission.** To use a queue, add the label `kueue.x-k8s.io/queue-name` to the `TrainJob`, with the name of your batch queue.

## 🆘 Houston, we have a problem

| Symptom | Where to look first |
|---------|---------------------|
| The pipeline server does not start | The conditions of its `DataSciencePipelinesApplication`: usually wrong storage credentials or an untrusted certificate |
| You typed the wrong bucket | You cannot edit it. Delete the pipeline server and create it again |
| The route of the pipeline server is not created | The length of the project name: keep it under 40 characters |
| An MLflow experiment is missing | The selected project: each one is a separate MLflow workspace |
| The trainer component is not ready | The JobSet operator, and its `JobSetOperator` resource called `cluster` |
| A `TrainJob` never starts | The events of its pods. If you use queues, also its `Workload`: quota, queue name and priority |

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
