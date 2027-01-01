# 🚦 Ganymede: the solution

Files and commands for [Ganymede](../README.md). Clone the repository, and run the commands from this folder. Try it on your own first. Nobody has run this from start to end on a cluster yet: if something is wrong, tell us.

## 1. Turn on Perses (platform crew)

It needs the Cluster Observability Operator, which you installed for the dashboards of Jupiter. See if the plugin is already there:

```bash
oc get uiplugin monitoring
```

If it is not, apply [`perses.yaml`](perses.yaml). If it is, do not replace it: only check that `perses` is enabled.

```bash
oc apply -f perses.yaml
```

## 2. Create the dashboard

[`dashboard.yaml`](dashboard.yaml) has four charts, with one line per copy. An administrator has to apply it, because it lives in the project of the operator.

```bash
oc apply -f dashboard.yaml
```

Reload the console and open **Observe > Dashboards (Perses)**. Choose the project `openshift-cluster-observability-operator`, and then *Odyssey - Smart routing*.

## 3. Send the traffic (app crew)

[`traffic.sh`](traffic.sh) uses the address, the key and the model [from Mars](../../04-mars/solution/README.md). Each run spends about 200,000 tokens, so raise the limit of your subscription first.

```bash
export MAAS_URL MAAS_API_KEY MODEL
```

```bash
./traffic.sh shared
```

Wait five minutes, so that the two tests do not mix in the chart. Then:

```bash
./traffic.sh different
```

With `shared`, the cache hit rate should go up and the first token should come sooner. With `different`, the hit rate should fall.

## Clean up

```bash
oc delete persesdashboard odyssey-smart-routing -n openshift-cluster-observability-operator
```

Then remove the second GPU, [as Jupiter explains](../../05-jupiter/README.md).
