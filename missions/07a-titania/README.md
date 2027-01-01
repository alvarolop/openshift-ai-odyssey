# 🚪 Titania: MCP gateway *(optional, orbits Uranus)*

> [!NOTE]
> **Did you know?** Titania is the largest moon of Uranus, and has the name of [the queen of the fairies](https://science.nasa.gov/uranus/moons/titania/) of Shakespeare.

## Why it matters

On Uranus, whoever reached the tool could use all of it. With many teams and many tools, somebody has to decide who uses what.

It is the same story as Earth and Mars, but for tools: one door in front of all of them, and each person sees a different part.

> [!WARNING]
> The MCP gateway is a **Technology Preview** in OpenShift AI 3.6: learn it and show it, but do not promise it for production yet.

**Before you launch:** [Uranus](../07-uranus/README.md) is done, and you have Connectivity Link 1.5 from [Mars](../04-mars/README.md). You also need an identity provider, such as Keycloak: `rhoai-gitops` can install it.

## What you should be able to explain

- When a team needs this gateway, and when the `ServiceAccount` of Uranus is enough
- What the gateway decides, and what the cluster still decides
- Why the gateway needs to know the person, and not only the agent

## Your challenge

### 💻 App crew leads

1. **Use one address.** Change the tool of the playground for the gateway, and log in with your token.
2. **Be two people.** Ask for the log of a pod as a normal user, and then as an operator. What changes?

### ⚙️ Platform crew helps

1. **Open the door.** Create the gateway, and put the tool of Uranus behind it.
2. **Decide who uses what.** Everybody can list the pods, but only the operators can read their logs.

**Extended mission: Add a second tool.** Put another MCP server behind the same address. What did the app crew have to change?

### Together 🤝

Agree on an answer for this customer: *"Every team wants to connect its own tools to its agents. How do we keep control?"*

## 🧭 Not sure where to start?

Try it on your own first. If you are stuck or short of time, these hints name the objects to look for. The documentation tells you the rest.

The steps 03 and 04 of [`rhoai-agentic`](https://github.com/alvarolop/rhoai-agentic) are your solution. That demo works on a real cluster, and tests the gateway with a script. Nobody has tried it from the playground yet: if something is wrong, tell us.

1. **Open the door.** A `Gateway` with a listener for MCP, and an `MCPGatewayExtension` that turns it into an MCP gateway.
2. **Register the tool.** The section `gateway` of the `MCPServer`, with the provider `kuadrant` and a `ConfigMap`. The gateway is also a new client, so let it in with `ingressFrom`.
3. **Decide who uses what.** An `AuthPolicy` checks the token first, and then if the roles of that person include the tool.
4. **Be two people.** In the **MCP** tab, the lock of each server lets you paste a token.

## 🆘 Houston, we have a problem

| Symptom | Where to look first |
|---------|---------------------|
| Every request answers `500` | OpenShift AI runs Authorino with TLS. The `Gateway` needs the annotation `security.opendatahub.io/authorino-tls-bootstrap: "true"` |
| Tools are listed, but every call ends in `504` | The network policy of the MCP server does not admit the pods of the gateway. Set `spec.network.ingressFrom` |
| The gateway says yes, but the cluster rejects the token | The server sends the token of the person to Kubernetes. Set `cluster_auth_mode = "kubeconfig"`, as on Uranus |
| The right person is rejected | The name of the client that has the roles: it ends in `-gateway-binding`. The roles are `tool:<name>` |
| The server disappears from the gateway after an edit | The dashboard removes that section when it saves. Edit those servers with `oc` |
| The gateway takes long to notice your changes | Its controller can run out of memory and restart. Known issue in 3.6 |

**Simulator:** send a request without a token, and another one as a person without roles. Your partner must say, from the response alone, which one is which.

## Star charts

| Read | To learn |
|------|----------|
| [Install the gateway](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/configure-install_mcp_gateway_operator) | What you need, and how to check it |
| [Register a server](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-deploying_and_managing_mcp_servers) | The section `gateway`, and the network |
| [MCP on OpenShift](https://github.com/alvarolop/rhoai-agentic/blob/main/docs/003-mcp-on-openshift.md) | The notes of the demo, with the traps that it found |

## Done when

- [ ] A request without a token is rejected
- [ ] Two people use the same address, and only one can read a log
- [ ] You can explain when a customer does **not** need this gateway
- [ ] You can answer the customer question in two minutes, without notes

**Next:** 🌊 [Neptune](../08-neptune/README.md).
