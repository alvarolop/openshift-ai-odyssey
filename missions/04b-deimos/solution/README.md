# 🚦 Deimos: the solution

Files and commands for [Deimos](../README.md). Clone the repository, and run the commands from this folder. Try it on your own first. Nobody has run this from start to end on a cluster yet: if something is wrong, tell us.

## 1. Run two copies with smart routing (platform crew)

You need the second GPU node ready. The `router` section of `earth-model` has grown with the journey:

| Stop | `router` section | Who can call the model |
|---|---|---|
| Earth | None | Applications inside the cluster |
| Mars | `gateway` and `route` | People outside, with a key |
| Deimos | The same, and `scheduler: {}` | The same people, and llm-d chooses the copy |

[`two-copies.yaml`](two-copies.yaml) has only what changes:

```bash
oc patch llminferenceservice earth-model -n mission-control --type merge --patch-file two-copies.yaml
```

```bash
oc get llminferenceservice earth-model -n mission-control -w
```

That is all: the default rules already send the requests that start the same to the copy that has them in its cache.

## 2. Send the traffic (app crew)

Use the script [`traffic.sh`](traffic.sh), with the address, the key and the model [from Mars](../../04-mars/solution/README.md). Each run spends about 200,000 tokens, so raise the limit of your subscription first.

```bash
export MAAS_URL MAAS_API_KEY MODEL
```

```bash
./traffic.sh shared
```

Wait five minutes, so that the two tests do not mix in the charts. Then:

```bash
./traffic.sh different
```

With `shared`, the cache hit rate should go up and the first token should come sooner.

## 3. Extended mission: see it in a chart

It needs the Cluster Observability Operator, which you installed for the metrics. See if the console can already draw Perses dashboards:

```bash
oc get uiplugin monitoring
```

If it is not there, apply [`perses.yaml`](perses.yaml). If it is, do not replace it: only check that `perses` is enabled.

```bash
oc apply -f perses.yaml
```

Then apply [`dashboard.yaml`](dashboard.yaml). An administrator has to do it, because it lives in the project of the operator:

```bash
oc apply -f dashboard.yaml
```

Reload the console and open **Observe > Dashboards (Perses)**. Choose the project `openshift-cluster-observability-operator`, and then *Odyssey - Smart routing*. It also shows the traffic that you have already sent.

## Clean up

```bash
oc delete persesdashboard odyssey-smart-routing -n openshift-cluster-observability-operator
```

Go back to one copy, and then scale the GPU `MachineSet` back to `1`:

```bash
oc patch llminferenceservice earth-model -n mission-control --type merge -p '{"spec":{"replicas":1}}'
```
