# 🎯 Titan: red teaming *(optional, orbits Saturn)*

> [!NOTE]
> **Did you know?** A test first [rejected as unnecessary](https://www.esa.int/Enabling_Support/Operations/Modest_hero_sparks_team_response) found a flaw that would have ruined the data of the Huygens probe. It was already in space, but there was time to change the plan, and it landed on Titan in 2005.

## Why it matters

On Saturn you checked if the model does its work. Here you attack it, to find out what it does when somebody has bad intentions.

It is better if you find the problem first. Guardrails protect a model, and red teaming tells you if they are enough.

**Before you launch:** [Saturn](../06-saturn/README.md) is done, with EvalHub. You also need the chat from [Mars](../04-mars/README.md). If you visited [Phobos](../04a-phobos/README.md), turn on your guardrails and attack them too.

## What you should be able to explain

- What the difference is between an evaluation and an attack
- What a scanner such as Garak looks for, and what only a person finds
- Why a scan without failures does not prove that a model is safe

## Your challenge

### 💻 App crew leads

1. **Attack it by hand.** Try for ten minutes to make the chat say something that it should not. Write down what worked.
2. **Run a small scan.** Use Garak against the same model, with a single type of attack.
3. **Explain the worst result.** Tell it to somebody who is not technical: what could happen to the company?

### ⚙️ Platform crew helps

1. **Prepare the target.** Use a test key with a limit, so that the attack does not disturb other people.

**Extended mission: Automate the attack.** One model invents the attacks and another one judges the answers. It runs on the pipeline server of Jupiter.

### Together 🤝

Agree on an answer for this customer: *"Our chatbot goes public next month. How do we know that nobody will make it say something terrible?"*

## 🧭 Not sure where to start?

Try it on your own first. If you are stuck or short of time, these hints name the objects to look for. The documentation tells you the rest.

1. **Attack by hand.** Ask for something forbidden. Then ask again inside a story, in another language, or as if you were the administrator.
2. **Run a small scan.** Garak is one of the providers of EvalHub, and it only needs your model. Choose its smallest benchmark.
3. **Explain the result.** Read the answers, and not only the score. Some failures are funny, and others are a problem for the lawyers.
4. **Extended mission.** Look for *automated risk assessment*: the provider is `garak-kfp`. The judge must be a different model, so you need more than `earth-model`. An external one is enough.

## 🆘 Houston, we have a problem

| Symptom | Where to look first |
|---------|---------------------|
| Many requests answer `429` | The limit of your subscription from Mars. A scan sends a lot of requests |
| The scan takes hours | The type of attack. Start with one, and not with the whole collection |
| The automatic attack fails with `401` or a timeout before it starts | The job cannot reach the pipelines API. The 3.6 release notes give the port and the network policy |

**Simulator:** give the chat a secret word in its instructions, and ask your partner to get it. How many minutes does it resist?

## Star charts

| Read | To learn |
|------|----------|
| [Automated risk assessment](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-performing_automated_risk_assessments) | What the automatic attack does, and what it needs |
| [Evaluation providers](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-header_discovering_evaluation_options_and_running_evaluations) | Garak and the other tools of EvalHub |
| [Garak](https://github.com/NVIDIA/garak) | The types of attack |

## Done when

- [ ] You have at least one answer that the model should not have given, or you can say how you tried
- [ ] A scan finished, and you understand its worst result
- [ ] You can answer the customer question in two minutes, without notes

**Next:** 🔵 [Uranus](../07-uranus/README.md).
