# 🔴 Mars: the solution for the app crew

Files and commands for [Mission 4](../README.md). Try it on your own first. Nobody has run this from start to end on a cluster yet: if something is wrong, tell us.

It is only for the app crew, and it starts when the platform crew has given you a subscription. To install Models as a Service, follow the [official documentation](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/configure-header_rhoai_3_configure_and_manage_maas).

## 1. Get your key

In the dashboard: **Gen AI studio** > **API keys** > **Create API key**. Choose your subscription, and copy the key: you see it [only once](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-manage_your_maas_api_keys).

## 2. Call the model from your laptop

Ask the platform crew for the address. It looks like `https://maas.<domain of the cluster>`.

```bash
MAAS_URL=https://maas.apps.example.com
```

Paste the key when this command waits. It does not show it, and it does not stay in the history:

```bash
read -rs MAAS_API_KEY
```

See which models you can use:

```bash
curl $MAAS_URL/v1/models -H "Authorization: Bearer $MAAS_API_KEY"
```

Write the `id` of the model exactly as the list shows it:

```bash
MODEL=ministral-3-3b
```

```bash
curl $MAAS_URL/v1/chat/completions -H "Authorization: Bearer $MAAS_API_KEY" -H "Content-Type: application/json" \
  -d '{"model": "'$MODEL'", "messages": [{"role": "user", "content": "Say hello from Mars"}]}'
```

### And the certificate?

On Earth, `curl` needed `--cacert`, because that certificate comes from inside the cluster. This address is public. If the cluster uses Let's Encrypt, as `ocp-on-aws` can do, everybody already trusts it and you need nothing.

If `curl` says that it does not trust the certificate, the cluster still has the default one. Do not turn the check off with `-k`: ask the platform crew to [install a trusted certificate](https://github.com/alvarolop/ocp-secured-integration#2-cert-manager).

## 3. Change the chat

Save your key in the cluster, never in Git:

```bash
oc create secret generic maas-api-key -n mission-control --from-literal=api-key="$MAAS_API_KEY"
```

In [your `open-webui.yaml` of Earth](../../03-earth/solution/open-webui.yaml), use the new address, and take the key from the `Secret`:

```yaml
        openaiBaseApiUrls:
          - https://maas.apps.example.com/v1
        openaiApiKeysExistingSecret: maas-api-key
        openaiApiKeysExistingSecretKey: api-key
```

Then delete these parts of Earth. **The chat does not work if you leave them:**

- `AIOHTTP_CLIENT_SSL_CERT_FILE`, `volumes` and `volumeMounts`. This CA *replaces* the public ones, so the chat would reject the certificate of Let's Encrypt.
- `openaiApiKeys`, with its `not-needed`.

Apply it again with `oc apply -f open-webui.yaml`, and say hello.

> [!CAUTION]
> The chat still has no login, and now it uses *your* key: whoever has the link spends your tokens. Delete it when you stop for the day, and apply it again for Phobos and Titan.

## 4. Reach your limit

With a tiny limit, a few calls are enough. Look for the `429`, and for the header `Retry-After`, which says how many seconds to wait:

```bash
for i in $(seq 10); do
  curl -s -o /dev/null -D - $MAAS_URL/v1/chat/completions -H "Authorization: Bearer $MAAS_API_KEY" \
    -H "Content-Type: application/json" \
    -d '{"model": "'$MODEL'", "messages": [{"role": "user", "content": "Tell me a long story about Mars"}]}' |
    grep -iE "^HTTP|^retry-after"
done
```

A good application waits that time and tries again. The documentation has [an example in Python](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-maas_user_access_troubleshooting).

When you finish, ask for a normal limit again: later missions send many requests.
