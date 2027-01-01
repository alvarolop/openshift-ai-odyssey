# 🚦 Ganymede: smart routing *(optional, orbits Jupiter)*

> [!NOTE]
> **Did you know?** Ganymede is [the only moon known to have its own magnetic field](https://science.nasa.gov/jupiter/jupiter-moons/ganymede/).

## Why it matters

On Jupiter, llm-d chose a copy for each request. Here you see that choice, in a dashboard that you build.

A customer believes a chart sooner than an explanation. And if one day the routing stops helping, the same chart tells you.

**Before you launch:** [Jupiter](../05-jupiter/README.md) is done and its two copies are **still running**. Remove the second GPU when you finish here, not before.

## What you should be able to explain

- Why two requests that start with the same text should go to the same copy
- Why a copy with a full cache is not always the best choice
- What a low cache hit rate means when every prompt is different

## Your challenge

### 💻 App crew leads

1. **Build the dashboard.** One line per copy: requests, cache hits and first token.
2. **Send two kinds of traffic.** First requests that share their instructions, then requests that share nothing.
3. **Explain the chart.** Where do you see that llm-d remembers?

### ⚙️ Platform crew helps

1. **Open the dashboards of the console.** Turn on Perses, the tool that draws them.

## 🧭 Not sure where to start?

Try it on your own first. If you are stuck or short of time, these hints name the objects to look for. The documentation tells you the rest.

1. **Turn on Perses.** With the Cluster Observability Operator, a `UIPlugin` of type `Monitoring` adds **Observe > Dashboards (Perses)** to the console.
2. **Build the dashboard.** It is a `PersesDashboard` object. Start with `vllm:prefix_cache_hits_total` and `vllm:prefix_cache_queries_total`, divided and grouped by `pod`. Red Hat publishes the queries.
3. **Send the traffic.** The instructions must be long, and the shared part must be at the **start** of the prompt: the cache only works from the first word.

The [solution](solution/README.md) has the dashboard and a script that sends the traffic.

## 🆘 Houston, we have a problem

| Symptom | Where to look first |
|---------|---------------------|
| The dashboard says that there is no data | User workload monitoring, and the time range. Run the query in **Observe > Metrics**: if it is empty there too, the problem is not the dashboard |
| The cache hit rate stays near zero with shared instructions | The start of the prompt. A date or a name in the first line makes every prompt different |
| Many requests answer `429` | The limit of your subscription from Mars |

**Simulator:** put the current time in the first line of the instructions, and send the shared traffic again. Many real applications do this. What happens to the cache?

## Star charts

| Read | To learn |
|------|----------|
| [Customize the llm-d dashboards](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/observe-customizing_llmd_observability_dashboards) | The queries for routing and cache, ready to copy |
| [Red Hat build of Perses](https://developers.redhat.com/articles/2026/04/02/red-hat-build-perses-cluster-observability-operator) | How to create dashboards in the console |

## Done when

- [ ] Your dashboard shows one line for each copy
- [ ] You can point at the moment when the traffic stopped sharing its instructions
- [ ] The second GPU is gone, as Jupiter asks

**Next:** 🪐 [Saturn](../06-saturn/README.md).
