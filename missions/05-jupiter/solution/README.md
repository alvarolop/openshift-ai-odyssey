# 🟤 Jupiter: the solution

Files and commands for [Mission 5](../README.md). Clone the repository, and run the commands from this folder. Try it on your own first. Nobody has run this from start to end on a cluster yet: if something is wrong, tell us.

## 1. Run two copies with smart routing (platform crew)

You need the second GPU node ready. The `router` section of `earth-model` has grown with the journey:

| Stop | `router` section | Who can call the model |
|---|---|---|
| Earth | None | Applications inside the cluster |
| Mars | `gateway` and `route` | People outside, with a key |
| Jupiter | The same, and `scheduler: {}` | The same people, and llm-d chooses the copy |

[`two-copies.yaml`](two-copies.yaml) has only what changes:

```bash
oc patch llminferenceservice earth-model -n mission-control --type merge --patch-file two-copies.yaml
```

```bash
oc get llminferenceservice earth-model -n mission-control -w
```

That is all: the default rules already send the requests that start the same to the copy that has them in its cache.

## 2. Send the traffic (app crew)

Use the [script of Ganymede](../../05a-ganymede/solution/traffic.sh), with the address, the key and the model [from Mars](../../04-mars/solution/README.md). Each run spends about 200,000 tokens, so raise the limit of your subscription first.

```bash
export MAAS_URL MAAS_API_KEY MODEL
```

```bash
../../05a-ganymede/solution/traffic.sh shared
```

Wait five minutes, so that the two tests do not mix in the charts. Then:

```bash
../../05a-ganymede/solution/traffic.sh different
```

With `shared`, the cache hit rate should go up and the first token should come sooner.

## Clean up

Visit [Ganymede](../../05a-ganymede/README.md) first if you want to. Then go back to one copy, and remove the second GPU:

```bash
oc patch llminferenceservice earth-model -n mission-control --type merge -p '{"spec":{"replicas":1}}'
```
