---
name: create-world
description: Design, review or rewrite a mission (planet or moon) of the OpenShift AI Odyssey. Use it before changing the story, the tasks, the hints, the problems or the solution of any missions/*/README.md, and when proposing a new stop.
---

# Create a world

A world is one stop of the trip: a planet or a moon. This skill explains how to think about it. [CONTRIBUTING.md](../../../CONTRIBUTING.md) explains the format, the limits of text and how to test.

## The question behind every world

> A customer starts with this topic tomorrow. What does the consultant need to know to start with them?

The reader is a colleague with little time who will sit in front of that customer. Do not start from the list of features of the product. Start from the customer:

1. **Where is the customer today?** What they already have when they arrive at this stop.
2. **What hurts?** The problem that makes them call. It is normally a limit of the previous world.
3. **What is the first useful thing?** The smallest result that proves the idea to that customer.
4. **What will they ask next?** That is the next world, or a moon.

If you cannot answer the four in one line each, the world is not ready to write.

## Guidance, not a tutorial

The Odyssey gives a direction to learn. It says what is worth learning, in which order, and how to know that you learned it.

| Part | How much it tells |
|------|-------------------|
| Challenge | The goal and why it matters. Never the commands |
| Hints | The name of the object, the page or the option. The reader looks for the rest |
| Solution folder | The files and the commands, for those who decide to open it |
| Official documentation | Big installations that change with each version. Link to them, do not copy them |

Two tests:

- **Too much:** can somebody finish by copying, without deciding or understanding anything? Move it to the solution, or remove it.
- **Too little:** would somebody who knows OpenShift, but not this topic, be lost for an hour? Name the object in a hint.

The Sun is the exception: it has all the steps, because it is only the starting point.

## One trip, not separate exercises

Each world uses what the last one left, and ends with a limit that the next one solves:

- **Venus** proves that a GPU works, and frees it.
- **Earth** gives you a model that works, and a chat. It is internal and nobody asks who you are.
- **Moon** teaches you to find the next model yourself.
- **Mars** opens the model to others, with keys and limits. This is the answer to the problem of Earth.
- **Phobos** checks what goes through that door.
- **Deimos** adds a second copy when there are many users.
- **Jupiter** repeats the training of somebody who left, with a pipeline, and MLflow records it. **Ganymede** trains the same small model in a job, without a GPU.
- **Saturn** decides with numbers if a model is good. **Titan** attacks it.
- **Uranus** gives the model one tool, to look at the cluster. Its permissions are the limit. **Titania** puts a door in front of the tools, as Mars did with the models.

So, in every world:

- Reuse the same model, chat and project. Do not ask for a new one without a reason.
- Let the reader feel the problem before you give the answer.
- Do not mention early what belongs to a later world. Earth does not talk about gateways.
- If a later world needs something, say that it must stay. If nobody needs it, say how to remove it.

## What we changed, and why

These are real decisions of this project. Learn the reason, not only the result.

| We had | We changed it to | Because |
|--------|------------------|---------|
| Venus deployed a model to test the GPU | The small test of NVIDIA | It was slow and it was another topic. Prove one thing with the lightest tool |
| Earth with authentication and a gateway | An internal model, without either | Too many ideas at once. The missing security is the reason to go to Mars |
| A runtime made by hand | The one that OpenShift AI brings | Use the default of the product, unless changing it is the lesson |
| Our own steps to install Models as a Service | The official documentation | It is complicated and it changes: we cannot maintain a copy |
| The app crew of Mars with few details | Commands in the solution | Nobody else explains that part. Guide more where the documentation guides less |
| "You can use another CA" in the chat | "Remove the CA of Earth" | It does not work if you leave it. If a step is mandatory, say it |
| Two GPUs for a long time | The second one only on Deimos | It costs money. Say why it is there, and when to remove it |
| The solution in the mission page | A `solution` folder | Who does not open it does not see it |
| Invented problems in Houston | Only problems that really happen | A false clue wastes the time of somebody who is already stuck |
| "Personal data is blocked" on Phobos | "It is hidden" | Check what the product does before you write it |
| Guardrails on the answers from the start | Only on the questions. The answers are the extended mission | The main path must not break the chat that already works |
| llm-d with custom routing rules, autoscaling and prefill/decode | Two copies and the default of llm-d, which reuses the cache | Nobody uses the rest on the first day. Link to it as "for another day" |
| Saturn with five tools: notebook, pipeline, MLflow, registry and training | A light world about pipelines and MLflow, and a full one about evaluations. Training and llm-d moved to moons | If you need many words to say what a world is about, it is more than one. Give the space to what customers ask more |
| Fine-tune a language model on Ganymede | Train the small fraud model in a job, on CPU | It was complex, and most customers never do it. Use the smallest example that teaches the idea |
| Uranus with documents, tools, a gateway and an agent in code | One tool, in the playground. The gateway is a moon, the documents are the extended mission, and OGX is in Deep Space | The same pattern as Earth and Mars: first the simple thing, and the door when many people want it |
| ConfigIQ on Earth | On the Moon | Earth is about deploying. Choosing and sizing is a more advanced question |
| The Moon deployed and measured a model | Research in three places | The lesson was how to choose. Deploying was already the lesson of Earth |

The pattern: **one idea in each world, in the order in which a customer needs it.** When something good does not fit, move it to another world, to a moon or to the extended mission.

## How to work on a world

1. **Read** the world, the one before and the one after. Look at what they leave running and what they promise.
2. **Answer the four questions** above, and write the lesson in one sentence: "After this, you can …".
3. **Check the facts** in the documentation of the version in the main README. Is it generally available or a preview? If you cannot confirm something, tell the owner. Do not write it as true.
4. **Propose before you write** when the story changes: the customer, the lesson, what each crew does, and what you take out. Recommend one option, and wait for the answer.
5. **Write the challenge.** The platform crew leads until Mars, and the app crew leads from Jupiter. Both crews must need each other.
6. **Choose the extended mission.** One step further with the same things, and not very difficult. The world must be complete without it.
7. **Write the hints, the problems and the solution**, in this order. Add a solution only if there is something that the documentation does not give.
8. **Read it as the consultant.** Remove everything that does not help with that customer.
9. **Follow the change.** Search for the other worlds that mention what you moved. Renaming a task resets the progress of who finished it, so do it only if the task is different.
10. **Test it** as CONTRIBUTING.md says, and tell the owner what was not tested on a real cluster.

## Before you finish

- [ ] It starts from a customer, and not from a component
- [ ] It teaches one idea, and you can say it in one sentence
- [ ] It uses what the reader already has
- [ ] The reader makes at least one decision
- [ ] Nobody can finish only by copying, and nobody is lost without a name to search for
- [ ] Every problem in Houston is real
- [ ] GPUs and money: the reader knows what to turn off
- [ ] The customer question can be answered with what this world teaches
- [ ] The end makes you want to visit the next world

## Learn from the next change

When the owner corrects a world, understand the reason. If it is useful for other worlds, add one row to the table above in the same commit. Keep this file short: merge rows that teach the same thing.
