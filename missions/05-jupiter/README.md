# 🟤 Mission 5 · Jupiter: pipelines and MLflow

> [!NOTE]
> **Did you know?** The main antenna of the Galileo probe never opened fully. With a tiny one and data compression, the team still [aimed for 70 % of its science goals](https://www.jpl.nasa.gov/news/press_kits/gllarpk.pdf).

## Why it matters

The person who built a model leaves, and only a notebook remains. Here you turn that notebook into a process that anybody can repeat.

Until now you used models that others had made. Now your customer makes their own. This one finds fraud in card payments: it is small, trains in a minute or two on a CPU, and reminds you that not all AI is a chat.

**Before you launch:** [Mercury](../01-mercury/README.md) is done. Work in `mission-control`, as before. You do not need a GPU: you can turn its node off until Saturn.

## What you should be able to explain

- Why a notebook that works is not enough to train a model again
- What belongs in a notebook, and what belongs in a pipeline
- What the pipeline does, and what MLflow remembers

## Your challenge

### 💻 App crew leads

1. **Turn a notebook into a pipeline.** One step trains the fraud model, and the next one saves it.
2. **Run it without the notebook.** Close the workbench, and start the pipeline from the dashboard.
3. **Find the run in MLflow.** You did not write any code for it. What did it record, and what is missing?

### ⚙️ Platform crew helps

1. **Deploy MLflow.** One server for the whole cluster, where each project sees only its own experiments.
2. **Create the pipeline server.** It needs a place to save its files: an S3 bucket.

**Extended mission: Compare two trainings.** Change one setting, send the accuracy to MLflow and put both side by side.

### Together 🤝

Agree on an answer for this customer: *"The data scientist who built our model has left. Can we still train it again?"*

## 🧭 Not sure where to start?

Try it on your own first. If you are stuck or short of time, these hints name the objects to look for. The documentation tells you the rest.

The [fraud detection tutorial](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/get_started-learn_openshift_ai_through_a_fraud_detection_example) has the notebooks and every step. You only need its parts about storage, workbenches and pipelines.

1. **Deploy MLflow.** Set `mlflowoperator` to `Managed` in the `DataScienceCluster`, and create an `MLflow` object. The version for tests only needs a volume.
2. **Create the pipeline server.** No S3? The tutorial has a script that installs a small one in your project, only for a lab. Then set `aipipelines` to `Managed`, and configure the server in the **Pipelines** tab of your project. It finds MLflow on its own.
3. **Open the notebooks.** Create a new workbench **after** the pipeline server, with a TensorFlow image and the connection to the bucket of the models. Clone the repository of the tutorial. The first notebook trains, and the second one saves.
4. **Create the pipeline.** In JupyterLab, the **Pipeline Editor** lets you drag both notebooks and connect them. The first one also needs the data file as a dependency.
5. **Find the run.** Go to **Develop & train** > **Experiments (MLflow)**.
6. **Extended mission.** In the training notebook, use `log_param` and `log_metric` of the MLflow SDK. Then select two runs and click **Compare**.

## 🆘 Houston, we have a problem

| Symptom | Where to look first |
|---------|---------------------|
| The pipeline server does not start | The conditions of its `DataSciencePipelinesApplication`: usually wrong storage credentials or an untrusted certificate |
| You typed the wrong bucket | You cannot edit it. Delete the pipeline server and create it again |
| The workbench cannot send the pipeline to the server | It was created before the server. Stop it and start it again |
| It works in the notebook, but the first step cannot find the data | Each step runs in its own pod. Add the data file to the dependencies of the step |
| The pipeline works, but there is no run in MLflow | The selected project, and the *Default* experiment. If MLflow does not answer, the pipeline does not fail |
| The second step cannot save the model | The keys of the bucket: the step takes them from the secret of the connection |

**Simulator:** make the second step of your pipeline fail. Your partner must find the cause from the dashboard, without opening your code.

## Star charts

| Read | To learn |
|------|----------|
| [Fraud detection tutorial](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/get_started-learn_openshift_ai_through_a_fraud_detection_example) | The model, the notebooks and the pipeline, step by step |
| [Configure pipeline servers](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-configuring_pipeline_servers) and [troubleshoot them](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-troubleshoot_pipeline_execution_issues) | Storage, database and common errors |
| [Install MLflow](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-install_and_configure_mlflow) | The version for tests and the one for production |
| [Pipelines and MLflow](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-tracking_pipeline_experiments_with_mlflow) | What a pipeline records on its own |
| [Compare experiments](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-track_and_compare_mlflow_experiments) | Runs, metrics and charts |

**For another day:** [run the pipeline every week](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-scheduling_pipeline_runs) or [register your models](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-register_models). You do not need them to start.

## Done when

- [ ] The pipeline runs from start to end without a notebook open
- [ ] The trained model is in your bucket, and its run is in MLflow
- [ ] You can say what the notebook alone did not tell you
- [ ] You can answer the customer question in two minutes, without notes

**Next:** 🎓 [Ganymede](../05a-ganymede/README.md) *(optional)* or 🪐 [Saturn](../06-saturn/README.md).
