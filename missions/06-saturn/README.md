# 🪐 Mission 6 · Saturn: evaluations

> [!NOTE]
> **Did you know?** The Cassini mission completed almost 300 orbits of Saturn, ran 2.5 million commands and [collected 635 GB of data](https://science.nasa.gov/resource/cassini-huygens-by-the-numbers/).

## Why it matters

“It looks good to me” is not a reason to release a model. Evaluation turns that opinion into a score that you can compare.

On Jupiter you automated how a model is made. Now you need to know if it is good, and if the next one is better. EvalHub runs the tests, and MLflow keeps the scores.

**Before you launch:** `earth-model` is in orbit, with your key from [Mars](../04-mars/README.md), and you have MLflow from [Jupiter](../05-jupiter/README.md). If you turned the GPU off, turn it on again.

## What you should be able to explain

- What a public benchmark tells you about your use case, and what it does not
- Why you need a few questions of your own
- How you would choose the score that stops a release

## Your challenge

### 💻 App crew leads

1. **Run a benchmark.** Give `earth-model` a small one. What does its score mean for your customer?
2. **Write ten questions.** Use your own topic, with the answers that you expect. Does the model pass?
3. **Set the limit.** Below which score would you stop a release, and why?

### ⚙️ Platform crew helps

1. **Deploy EvalHub.** Connect it to MLflow, so that every score is saved.

**Extended mission: Compare two models.** Give the same tests to the model that you chose on the Moon. Does the same one win in the benchmark and in your questions?

### Together 🤝

Agree on an answer for this customer: *"We want to move to a newer model. How do we know that nothing gets worse?"*

## 🧭 Not sure where to start?

Try it on your own first. If you are stuck or short of time, these hints name the objects to look for. The documentation tells you the rest.

1. **Deploy EvalHub.** Set `trustyai` to `Managed` in the `DataScienceCluster`, and create an `EvalHub` object. It needs a database and the address of MLflow.
2. **Run a benchmark.** In the dashboard: **Develop & train** > **Evaluations**. Use the address and the key of the model from Mars. Limit the number of samples, or it can take hours.
3. **Write your questions.** Start from the five prompts that you saved on the Moon, if you were there. Decide what a good answer is **before** you read the answers. A table is enough: you do not need EvalHub for this part.
4. **Set the limit.** Each evaluation accepts a threshold, and then says if the model passed.
5. **Extended mission.** With only one GPU, test one model after the other, with the same number of samples. Then compare the runs in MLflow, and put `earth-model` back.

## 🆘 Houston, we have a problem

| Symptom | Where to look first |
|---------|---------------------|
| *Evaluations* is not in the menu | The `OdhDashboardConfig` object: the page can be disabled there |
| The page is there, but your project cannot run evaluations | The project must be registered as a namespace of EvalHub, and you need permissions in EvalHub and MLflow |
| Jobs fail with `x509: certificate signed by unknown authority` | EvalHub does not trust the MLflow route. Give it the ingress CA. Typical after an upgrade from 3.5 |
| The evaluation fails or is very slow, and the model answers `429` | The limit of your subscription from Mars |
| The `ifeval` benchmark fails while it loads its data | Known issue in 3.6. Use `leaderboard_ifeval` instead |
| Two runs of the same evaluation give different scores | Temperature, number of samples and model version. Record them before you compare |

**Simulator:** start an evaluation against a model name that does not exist. How long does it take to fail, and where is the useful message?

## Star charts

| Read | To learn |
|------|----------|
| [Evaluate AI system quality](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-header_rhoai_3_evaluate_ai_system_quality) | EvalHub from installation to results |
| [Run a benchmark from the dashboard](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-evalhub_submit_evaluation_job_dashboard) | The form, step by step |
| [Known issues in 3.6](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/whats_new-red_hat_openshift_ai_3_6_release_notes) | Which benchmarks fail, and the workarounds |

## Done when

- [ ] The score of `earth-model` is in MLflow
- [ ] You have a small test set of your own
- [ ] You wrote down the score that would stop a release, and why
- [ ] You can answer the customer question in two minutes, without notes

**Next:** 🎯 [Titan](../06a-titan/README.md) *(optional)* or 🔵 [Uranus](../07-uranus/README.md).
