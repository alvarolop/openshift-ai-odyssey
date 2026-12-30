# 🟡 Titan: evaluation *(optional, orbits Saturn)*

> [!NOTE]
> **Did you know?** A test first [rejected as unnecessary](https://www.esa.int/Enabling_Support/Operations/Modest_hero_sparks_team_response) found a flaw that would have ruined the data of the Huygens probe. It was already in space, but there was time to change the plan, and it landed on Titan in 2005.

## Why it matters

“It looks good to me” is not a reason to release a model. Evaluation turns that opinion into a score that you can compare and repeat. It decides if a model is ready to go out; guardrails protect it afterwards.

**Before you launch:** a model with an endpoint, and MLflow from [Saturn](../06-saturn/README.md).

## What you should be able to explain

- What a public benchmark tells you about your use case, and what it does not
- The difference between evaluating a model, a RAG system and an agent
- What EvalHub adds on top of the individual evaluation tools
- What an adversarial scan with Garak looks for
- How you would choose the threshold that stops a release

## Your challenge

### 💻 App crew leads

1. **Compare two models.** Run the same small benchmark on both.
2. **Write ten questions.** Use your own topic and expected answers. Does the same model win?
3. **Run a safety scan.** Explain the worst result to somebody who is not technical.

### ⚙️ Platform crew helps

1. **Deploy EvalHub.** Connect it to MLflow, so every score is saved.

**Extended mission: Queue the evaluations.** Use the batch queue from Venus, so that they never take a GPU away from a production model.

### Together 🤝

Agree on an answer for this customer: *"We want to move to a newer model. How do we know that nothing gets worse?"*

## 🧭 Not sure where to start?

Try it on your own first. If you are stuck or short of time, these hints name the objects to look for. The documentation tells you the rest.

1. **Deploy EvalHub.** Set `trustyai` to `Managed` in the `DataScienceCluster`, and create an `EvalHub` object. It needs a database and the address of MLflow.
2. **Run a benchmark.** In the dashboard: **Develop & train** > **Evaluations**. Limit the number of samples, or it can take hours. Use the same limit for both models.
3. **Write your questions.** Start from the five prompts that you saved on the Moon. Decide what a good answer is before you read the answers.
4. **Scan for risks.** The scanner is Garak, and the job runs on the pipeline server from Saturn. Start with a single type of attack.

## 🆘 Houston, we have a problem

| Symptom | Where to look first |
|---------|---------------------|
| Jobs fail with `x509: certificate signed by unknown authority` | EvalHub does not trust the MLflow route. Give it the ingress CA. Typical after an upgrade from 3.5 |
| The `ifeval` benchmark fails while it loads its data | Known issue in 3.6. Use `leaderboard_ifeval` instead |
| A risk assessment fails with `401` or a timeout before it starts | The job cannot reach the pipelines API. The 3.6 release notes give the port and the network policy |
| Two runs of the same evaluation give different scores | Temperature, number of samples and model version. Record them before you compare |

**Simulator:** start an evaluation against a model name that does not exist. How long does it take to fail, and where is the useful message?

## Star charts

| Read | To learn |
|------|----------|
| [Evaluate AI system quality](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-header_rhoai_3_evaluate_ai_system_quality) | EvalHub from installation to results |
| [Automated risk assessment](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-performing_automated_risk_assessments) | Safety scans |
| [Known issues in 3.6](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/whats_new-red_hat_openshift_ai_3_6_release_notes) | Which benchmarks fail, and the workarounds |

## Done when

- [ ] Two models have comparable scores in MLflow
- [ ] You have a small test set of your own
- [ ] You wrote down the threshold that would stop a release, and why
- [ ] You can answer the customer question in two minutes, without notes

**Next:** 🔵 [Uranus](../07-uranus/README.md).
