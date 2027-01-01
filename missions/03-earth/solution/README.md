# 🌍 Earth: the solution

Files and commands for [Mission 3](../README.md). Clone the repository, and run the commands from this folder. Try it on your own first. Nobody has run this from start to end on a cluster yet: if something is wrong, tell us.

## 1. Deploy the model (platform crew)

In [`earth-model.yaml`](earth-model.yaml), change the name of the hardware profile to yours. Then apply it:

```bash
oc apply -f earth-model.yaml
```

Wait until it is ready:

```bash
oc get llminferenceservice earth-model -n mission-control -w
```

### No GPU?

Use your CPU profile (at least 10 cores and 16 GiB) and change these values in `earth-model.yaml`:

| Field | Value |
|---|---|
| `model.uri` | `oci://quay.io/redhat-ai-services/modelcar-catalog:granite-3.3-2b-instruct` |
| `model.name` | `granite-3-3-2b` |
| `VLLM_ADDITIONAL_ARGS` | `--max-model-len=32768` |
| A new variable, `VLLM_CPU_KVCACHE_SPACE` | `"8"` |
| `image`, in the container `main` | The CPU image that OpenShift AI brings. The command below prints it |

```bash
oc get template vllm-cpu-x86-runtime-template -n redhat-ods-applications -o jsonpath='{.objects[0].spec.containers[0].image}{"\n"}'
```

## 2. Call the model (app crew)

From the terminal of your workbench:

```bash
URL=https://earth-model-kserve-workload-svc.mission-control.svc.cluster.local:8000/v1
CA=/var/run/secrets/kubernetes.io/serviceaccount/service-ca.crt
```

```bash
curl --cacert $CA $URL/models
```

```bash
curl --cacert $CA $URL/chat/completions -H "Content-Type: application/json" \
  -d '{"model": "ministral-3-3b", "messages": [{"role": "user", "content": "Say hello from orbit"}]}'
```

## 3. Open the chat (app crew)

Argo CD needs permission to create things in the project:

```bash
oc label namespace mission-control argocd.argoproj.io/managed-by=openshift-gitops
```

Apply [`open-webui.yaml`](open-webui.yaml), the Argo CD application that installs the chart. The platform crew may have to do it.

```bash
oc apply -f open-webui.yaml
```

Open the address that this command prints:

```bash
oc get route open-webui -n mission-control -o jsonpath='https://{.spec.host}{"\n"}'
```

## Clean up

The chat has no login. You need it again on Mars, so delete it if you stop here. Keep `earth-model`: later missions need it.

```bash
oc delete application open-webui -n openshift-gitops
```
