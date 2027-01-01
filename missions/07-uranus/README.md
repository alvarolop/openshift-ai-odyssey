# 🔵 Mission 7 · Uranus: an agent for your cluster

> [!NOTE]
> **Did you know?** When Voyager 2 reached Uranus, a message and its reply took [about 5.5 hours](https://ntrs.nasa.gov/api/citations/19910073731/downloads/19910073731.pdf). It followed a plan from Earth, but reacted to faults on its own.

## Why it matters

A model only knows what it read when it was trained. Give it a tool, and it can look at your cluster and tell you what is wrong.

That is an agent: a model, some tools, and permission to decide the next step. MCP is the standard way to connect those tools, so the same one works with any model.

**Before you launch:** `earth-model` is in orbit, published on [Mars](../04-mars/README.md) and with a generous limit: an agent calls the model several times for each question. If you turned the GPU off, turn it on again.

## What you should be able to explain

- What an agent has that a chat does not have
- Who decides to use the tool, and who runs it
- Why the permissions protect you, and the prompt does not
- Why you check what an agent says about itself, and how

## Your challenge

### 💻 App crew leads

1. **Ask without the tool.** Break a pod, and ask the model in the playground what is wrong with it. How would it know?
2. **Ask with the tool.** Turn it on, and ask the same question. Find the call in the chat: what did the model ask for?
3. **Ask for something dangerous.** Tell it to delete the pod. It cannot, and it gives you a reason. Is it the real one?

### ⚙️ Platform crew helps

1. **Teach `earth-model` to use tools.** The model knows how, but vLLM has that option off.
2. **Offer the tool of OpenShift.** It can only look, and only inside `mission-control`. Add it to the playground.

**Extended mission: Ask about a document.** Upload one in the playground, and ask something that only the document says.

### Together 🤝

Agree on an answer for this customer: *"We want an AI that helps us to operate OpenShift. How do we make sure that it does not break anything?"*

## 🧭 Not sure where to start?

Try it on your own first. If you are stuck or short of time, these hints name the objects to look for. The documentation tells you the rest.

The [solution](solution/README.md) has the files and the commands.

1. **Teach the model.** Add two options to the vLLM arguments of `earth-model`: one turns on the automatic choice of tools, and the other says how this model writes its calls. The model card has both.
2. **Offer the tool.** Create an `MCPServer` object, and the MCP Lifecycle Operator does the rest. Give it its own `ServiceAccount`, with the role `view` only in `mission-control`. Then add its address to the `ConfigMap` that the playground reads.
3. **Open the playground.** Set `ogx` to `Managed` in the `DataScienceCluster`. Then go to **Gen AI studio** > **Playground**, and create one for `mission-control` with `earth-model`.
4. **Break a pod.** An image that does not exist is enough. Ask about the pods in the project, as in the solution. The tools are in the **MCP** tab.
5. **Look for the real reason.** Compare what the model says with the list of its tools, and with the permissions of the `ServiceAccount`.
6. **Extended mission.** The **Knowledge** tab takes PDF, DOC and CSV files, and creates its own database *(Technology Preview)*. Use notes without private data.

## 🆘 Houston, we have a problem

| Symptom | Where to look first |
|---------|---------------------|
| The model never uses the tool, or you see the call as text | The two options of vLLM. Without them, there is no clear error |
| The model answers in general, or asks you something, and does not look | It is small, and does not always choose well. Write in the **Prompt** tab: "Always use your tools to look at the cluster before you answer" |
| The MCP tab is empty | Each entry of the `ConfigMap` must be valid JSON, and its name and project must be exact |
| The server is in **AI asset endpoints**, but not in the playground | Its status is *Error*: the playground hides it. Check `spec.network.ingressFrom` of the `MCPServer`, because the network is closed by default |
| The tool answers `forbidden` | The `RoleBinding` of its `ServiceAccount`. In any other project, it is the right answer |
| The chat answers `429` in the middle of a question | The limit of your subscription from Mars. Every step of the agent spends tokens |
| The dashboard does not let you deploy the MCP server of OpenShift | It asks for an MCP gateway. Here you do not need one: create the object with `oc` |

**Simulator:** take the `RoleBinding` away and ask again. Does the agent tell you that it cannot see the pods, or does it invent an answer?

## Star charts

| Read | To learn |
|------|----------|
| [MCP Lifecycle Operator](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/configure-enabling_mcp_lifecycle_management) | What it creates for you, and what is supported |
| [Requirements of the playground](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-configure_playground_requirements_and_assets) | The options of the model, and the list of tools |
| [Test MCP servers in the playground](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-test_and_evaluate_models_in_the_playground) | The MCP tab, step by step |
| [The MCP server of OpenShift](https://docs.redhat.com/en/documentation/openshift_container_platform/4.22/integrate-ai_app_mcp_server_install_helm) | All its tools, and how to limit them |

## Done when

- [ ] The model found the problem of a real pod with the tool, and could not do it without
- [ ] You can show the call, and what came back
- [ ] You can explain why the agent cannot delete anything, even if you ask nicely
- [ ] You can answer the customer question in two minutes, without notes

**Next:** 🚪 [Titania](../07a-titania/README.md) *(optional)* or 🌊 [Neptune](../08-neptune/README.md).
