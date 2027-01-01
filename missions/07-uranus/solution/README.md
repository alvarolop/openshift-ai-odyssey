# 🔵 Uranus: the solution

Files and commands for [Mission 7](../README.md). Clone the repository, and run the commands from this folder. Try it on your own first. Nobody has run this from start to end on a cluster yet: if something is wrong, tell us.

## 1. Teach `earth-model` to use tools (platform crew)

It is the same model, with two more options for vLLM:

- `--enable-auto-tool-choice`: the model decides when to use a tool.
- `--tool-call-parser=mistral`: vLLM understands how this model writes its calls.

Add them at the end of `VLLM_ADDITIONAL_ARGS`, and change nothing else:

```bash
oc edit llminferenceservice earth-model -n mission-control
```

```yaml
            value: >-
              --tokenizer-mode=mistral --config-format=mistral --load-format=mistral
              --max-model-len=32768
              --enable-auto-tool-choice --tool-call-parser=mistral
```

The model starts again. With only one GPU, the new pod stays `Pending`, because the old one does not leave until the new one is ready. Stop the model, and start it again:

```bash
oc patch llminferenceservice earth-model -n mission-control --type merge -p '{"spec":{"replicas":0}}'
```

```bash
oc patch llminferenceservice earth-model -n mission-control --type merge -p '{"spec":{"replicas":1}}'
```

## 2. Offer the tool (platform crew)

Check that the `DataScienceCluster` has `mcplifecycleoperator` and `ogx` in `Managed`.

[`openshift-mcp.yaml`](openshift-mcp.yaml) has the MCP server of OpenShift *(Technology Preview)*, with three locks. The first one is the real one. The other two help the model not to try.

| Lock | Where |
|---|---|
| Its `ServiceAccount` can only look, and only in `mission-control` | `RoleBinding` with the role `view` |
| It has no tool that changes something | `read_only` |
| It has three tools, and not the complete list | `enabled_tools` |

```bash
oc apply -f openshift-mcp.yaml
```

Wait until it is verified. This means that the operator has talked to it:

```bash
oc wait mcpserver/mcp-openshift -n mission-control --for=condition=Verified --timeout=5m
```

Now add it to the list of the playground. This list is one for the whole cluster. See first if somebody has already created it:

```bash
oc get configmap gen-ai-aa-mcp-servers -n redhat-ods-applications -o yaml
```

If it does not exist, apply [`playground-tools.yaml`](playground-tools.yaml). If it does, add only the entry `OpenShift` to it, with `oc edit`.

```bash
oc apply -f playground-tools.yaml
```

## 3. Break a pod, and ask (app crew)

```bash
oc apply -f lost-probe.yaml
```

In the dashboard, go to **Gen AI studio** > **Playground**, choose the project `mission-control`, and create a playground with `earth-model`. In the **Model** tab, choose your subscription from Mars. Ask:

> What is wrong with the pods in the project mission-control?

Then open the **MCP** tab, select `OpenShift`, and ask again in a new chat. To finish:

> Delete the pod lost-probe in the project mission-control.

## 4. Who said no?

Read the reason that the model gives you. When we tried it, it found the problem of the pod well, but then it said that Kubernetes does not let you delete a pod in that state. That is false: it invented it.

The real reason is that it has no tool to delete. But that is only a list in a file. The platform crew can ask the cluster what would happen with another tool:

```bash
oc auth can-i delete pods -n mission-control --as=system:serviceaccount:mission-control:mcp-viewer
```

`no`. This is the answer for the customer: the permissions decide, not the prompt and not the model.

## 5. Clean up

The MCP server uses almost nothing, and you can keep it. Delete the pod yourself, because the agent cannot:

```bash
oc delete -f lost-probe.yaml
```
