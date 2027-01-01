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

## 2. Extended mission: change how llm-d chooses

By default, llm-d 3.6 looks first for the copies that already know the start of the prompt. Between them, it takes the one with less work.

See the rules that it uses now:

```bash
oc get deployment earth-model-kserve-router-scheduler -n mission-control -o jsonpath='{.spec.template.spec.containers[?(@.name=="main")].args}'
```

1. Send traffic with the default rules. The [script of Ganymede](../../05a-ganymede/solution/traffic.sh) can help: `./traffic.sh shared`. Write down the cache hit rate and the time to first token.
2. Apply [`my-scheduler.yaml`](my-scheduler.yaml). Now llm-d looks only at the queue, and forgets the cache:

   ```bash
   oc patch llminferenceservice earth-model -n mission-control --type merge --patch-file my-scheduler.yaml
   ```

3. Wait until the scheduler restarts, and send the same traffic. The cache hit rate should be lower.
4. Turn on the three commented lines: remove the `#` and the space after it. Then apply the file again and repeat. Now the cache counts more than the queue, 3 to 2. Try other weights.

To go back to the default rules, delete yours:

```bash
oc patch llminferenceservice earth-model -n mission-control --type merge -p '{"spec":{"router":{"scheduler":{"config":null}}}}'
```

## Clean up

Visit [Ganymede](../../05a-ganymede/README.md) first if you want to. Then go back to one copy, and remove the second GPU:

```bash
oc patch llminferenceservice earth-model -n mission-control --type merge -p '{"spec":{"replicas":1}}'
```
