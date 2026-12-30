# 🔵 Mission 7 · Uranus: agentic AI with OGX and MCP

> [!NOTE]
> **Did you know?** When Voyager 2 reached Uranus, a message and its reply took [about 5.5 hours](https://ntrs.nasa.gov/api/citations/19910073731/downloads/19910073731.pdf). It followed a plan from Earth, but reacted to faults on its own.

## Why it matters

A chatbot answers; an agent also does things. Here you give a model knowledge and tools, and let it decide the next step.

It searches your documents and calls your systems through standard interfaces, so you can change the model later without starting again.

**Before you launch:** a model that supports tool calling, better if it is behind [Jupiter](../05-jupiter/README.md). A small model works, but it will choose the wrong tool more often.

## What you should be able to explain

- What turns a chat into an agent: the loop, the tools and the memory
- What OGX does for you, and when you would run the loop in your own code
- What RAG solves, and why most bad answers are really bad searches
- What MCP standardizes, and why a gateway in front of the MCP servers matters
- Which parts are generally available in 3.6, and which are still a preview

## Your challenge

### 💻 App crew leads

1. **Ask about your document.** Try the playground without it first, and then with it.
2. **Add a tool.** Connect an MCP server and see when the model decides to use it.
3. **Move the idea to code.** Build the same agent with OGX or a framework that you like.

### ⚙️ Platform crew helps

1. **Prepare the tools.** Enable OGX and the playground, and publish an MCP server through the MCP gateway.
2. **Give each team its tools.** Two groups, one address, different tools.

### Together 🤝

Agree on an answer for this customer: *"We want an agent that opens support tickets. What can go wrong, and who is responsible?"*

## 🧭 Not sure where to start?

Try it on your own first. If you are stuck or short of time, these hints name the objects to look for. The documentation tells you the rest.

1. **Turn on the components.** Set `ogx` and `mcplifecycleoperator` to `Managed` in the `DataScienceCluster`. The playground is in **Gen AI studio**.
2. **Try your document.** Upload one that the model cannot know, such as internal notes without private data. Ask the same question before and after.
3. **Deploy a tool.** The MCP Catalog, in **AI hub**, creates an `MCPServer` object for you. Start with a simple one that only reads.
4. **Add the gateway.** It comes with Red Hat Connectivity Link. `MCPGatewayExtension` turns a `Gateway` into an MCP gateway, and each server joins with an `MCPServerRegistration`. An `AuthPolicy` decides who sees which tools.
5. **Write the agent.** An `OGXServer` object gives you an endpoint. Use an OpenAI client with that address, ending in `/v1`.

## 🆘 Houston, we have a problem

| Symptom | Where to look first |
|---------|---------------------|
| An OpenAI client cannot talk to OGX | The base URL: it must end in `/v1` |
| The model never calls a tool | Whether it supports tool calling, and whether vLLM runs with `--enable-auto-tool-choice` |
| The answer ignores your documents | The search first: is the right passage found? Only then look at the prompt |
| Tools are listed, but every call ends in `504` | The network policy of the MCP server does not admit the gateway pods. Set `spec.network.ingressFrom` |
| An MCP server disappears from the gateway after an edit | The dashboard removes that field when it saves. Edit those servers with `oc` |
| You cannot deploy the OpenShift MCP server from the catalog | It requires an MCP gateway with guardrails first |

**Simulator:** give a tool a vague description, such as "does things with data". See how often the agent picks it, then fix only the description.

## Star charts

| Read | To learn |
|------|----------|
| [Hospital help desk tutorial](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/get_started-learn_openshift_ai_through_a_hospital_helpdesk_example) | RAG, tools and an agent, step by step |
| [The Gen AI playground](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-rhoai_3_use_the_gen_ai_playground) | Try models, documents and tools without code |
| [OGX overview and APIs](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-ogx_overview_and_apis) | What it offers, and the support level of each part |
| [Configure agentic workflows](https://docs.redhat.com/en/documentation/red_hat_openshift_ai/3.6/develop-configure_agentic_workflows) | MCP servers and permissions |
| [MCP on OpenShift](https://github.com/alvarolop/rhoai-agentic/blob/main/docs/003-mcp-on-openshift.md) | A gateway with tools per group |

## Done when

- [ ] An answer cites your own document
- [ ] An agent calls a tool, and you can show the call
- [ ] Two users see different tools at the same address
- [ ] You can answer the customer question in two minutes, without notes

**Next:** 🌊 [Neptune](../08-neptune/README.md).
