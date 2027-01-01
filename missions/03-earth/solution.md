# 🌍 Earth: the solution

Files and commands for [Mission 3](README.md). Try it on your own first. Nobody has run this from start to end on a cluster yet: if something is wrong, tell us.

## 1. Deploy the model (platform crew)

Save this as `earth-model.yaml`. Change the name of the hardware profile to yours, and apply it with `oc apply -f earth-model.yaml`.

```yaml
apiVersion: serving.kserve.io/v1alpha2
kind: LLMInferenceService
metadata:
  name: earth-model
  namespace: mission-control
  labels:
    opendatahub.io/dashboard: "true"
  annotations:
    opendatahub.io/hardware-profile-name: my-gpu-profile
    opendatahub.io/hardware-profile-namespace: redhat-ods-applications
    # No authentication yet: it needs a gateway, and that comes on Mars.
    security.opendatahub.io/enable-auth: "false"
spec:
  replicas: 1
  model:
    uri: oci://registry.redhat.io/rhai/modelcar-ministral-3-3b-instruct-2512:3.0
    name: ministral-3-3b
  # No "router" section: the model is only for applications inside the cluster.
  template:
    containers:
      - name: main
        env:
          - name: VLLM_ADDITIONAL_ARGS
            value: >-
              --tokenizer-mode=mistral --config-format=mistral --load-format=mistral
              --max-model-len=32768
```

Wait until it is ready:

```bash
oc get llminferenceservice earth-model -n mission-control -w
```

### No GPU?

Use your CPU profile (at least 10 cores and 16 GiB) and change these values:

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

Save this as `open-webui.yaml` and apply it with `oc apply -f open-webui.yaml`. The platform crew may have to do it.

```yaml
apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
  name: open-webui
  namespace: openshift-gitops
  finalizers:
    - resources-finalizer.argocd.argoproj.io # deletes the chat when you delete the application
spec:
  project: default
  destination:
    server: https://kubernetes.default.svc
    namespace: mission-control
  source:
    repoURL: https://helm.openwebui.com/
    chart: open-webui
    targetRevision: 18.0.0
    helm:
      valuesObject:
        ollama:
          enabled: false
        pipelines:
          enabled: false
        websocket:
          enabled: false
        persistence:
          enabled: false
        openaiBaseApiUrls:
          - https://earth-model-kserve-workload-svc.mission-control.svc.cluster.local:8000/v1
        openaiApiKeys:
          - not-needed # the model asks for no key
        extraEnvVars:
          - name: WEBUI_AUTH
            value: "false"
          - name: WEBUI_SECRET_KEY_FILE
            value: /app/backend/data/.webui_secret_key
          # Without this, the chat sends tools that the model is not configured to use.
          - name: DEFAULT_MODEL_PARAMS
            value: '{"function_calling": "legacy"}'
          # Trust the certificate of the services of the cluster.
          - name: AIOHTTP_CLIENT_SSL_CERT_FILE
            value: /etc/service-ca/service-ca.crt
        volumes:
          - name: service-ca
            configMap:
              name: openshift-service-ca.crt # OpenShift creates it in every project
        volumeMounts:
          container:
            - name: service-ca
              mountPath: /etc/service-ca
              readOnly: true
        extraResources:
          - apiVersion: route.openshift.io/v1
            kind: Route
            metadata:
              name: open-webui
            spec:
              to:
                kind: Service
                name: open-webui
              port:
                targetPort: http
              tls:
                termination: edge
  syncPolicy:
    automated: {}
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
