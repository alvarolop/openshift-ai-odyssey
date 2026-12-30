# ☀️ Sun: the OpenShift cluster

> [!NOTE]
> **Did you know?** The Sun contains 99.86 % of all the mass in the solar system. Every planet, moon, asteroid and comet combined makes up the remaining 0.14 %. Everything in this Odyssey orbits around it.

## Why it matters

OpenShift AI is not a separate platform: it runs on OpenShift and uses its nodes, storage, network, identity and operators. When something fails on a later planet, the cause is often down here. Get a healthy cluster, and know how to tell that it is healthy.

**Before you launch:** install the `oc` CLI ([download](https://mirror.openshift.com/pub/openshift-v4/clients/ocp/stable-4.22/)).

## What you should be able to explain

- What the installer creates for you on AWS, and what a MachineSet does
- What a cluster operator is, and how it differs from an operator that you install yourself
- What a default storage class is for, and which later missions depend on it
- Why AI workloads need larger workers than a typical web application

## Get your cluster

### Option A — Red Hatters: AWS account from RHDP + `ocp-on-aws`

> [!IMPORTANT]
> Get your AWS credentials from the [Red Hat Demo Platform](https://catalog.demo.redhat.com/catalog?item=babylon-catalog-prod/sandboxes-gpte.sandbox-open.prod&utm_source=webapp&utm_medium=share-link): order **Red Hat Open Environments** > **AWS Blank Open Environment**. It is an empty AWS account, so you install OpenShift yourself in the next steps.

1. Order the environment and wait for the email with the AWS access key, the secret key and the Route 53 domain.
2. Copy your pull secret from the [OpenShift Cluster Manager](https://console.redhat.com/openshift/downloads#tool-pull-secret).
3. Clone [alvarolop/ocp-on-aws](https://github.com/alvarolop/ocp-on-aws) and create your own config file:

   ```bash
   git clone https://github.com/alvarolop/ocp-on-aws.git
   cd ocp-on-aws
   cp aws-ocp4-config aws-ocp4-config-labs
   ```

4. Fill in these values in `aws-ocp4-config-labs`:

   | Variable | Value |
   |----------|-------|
   | `RHPDS_TOP_LEVEL_ROUTE53_DOMAIN` | Domain from the email, without the leading dot |
   | `AWS_ACCESS_KEY_ID` / `AWS_SECRET_ACCESS_KEY` | Credentials from the email |
   | `AWS_DEFAULT_REGION` | The region closest to you (default `eu-central-1`) |
   | `RHOCM_PULL_SECRET` | Your pull secret, between single quotes |
   | `WORKER_REPLICAS` | `3` *(the default, `1`, is too small for OpenShift AI and its operators)* |

5. Install the cluster:

   ```bash
   ./aws-ocp4-install.sh ./aws-ocp4-config-labs
   ```

> [!CAUTION]
> `aws-ocp4-config-labs` contains your AWS keys and pull secret: never commit it. Keep the installation directory too, because the script that destroys the cluster needs it. Stop or destroy the cluster when you are not using it.

### Option B — Everyone else: Bring your own cluster

You need an OpenShift 4.22 cluster on AWS. The cluster must have:
- At least 3 worker nodes with a minimum of `m6a.4xlarge` instance type (or equivalent)
- `cluster-admin` access

If you do not have a cluster, follow the [Installing on AWS IPI](https://docs.redhat.com/en/documentation/openshift_container_platform/4.22/install-install_on_aws_intro_install_on_aws) documentation and return here once the cluster is up.

## Your challenge

### Platform crew ⚙️

1. Install the cluster, or get `cluster-admin` access to one.
2. Prove that it is healthy: nodes, cluster operators and a default storage class.
3. Find out how much CPU and memory is free on the workers. You need that number on Mercury.

### App crew 💻

1. Log in with the web console and with `oc`.
2. Create a project, deploy any small web application and open it through a Route.
3. Delete its pod and watch what brings it back.

### Together 🤝

Agree on an answer for this customer: *"We already have a Kubernetes cluster. Why should our AI platform run on OpenShift?"*

## 🆘 Houston, we have a problem

| Symptom | Where to look first |
|---------|---------------------|
| The installer stops while it creates machines | The AWS quota of that region for the instance type you chose |
| `oc login` fails with an `x509` error | The cluster uses a certificate that your laptop does not trust. Add its CA instead of getting used to skipping the check |
| A cluster operator is `Degraded` | `oc describe clusteroperator <name>`: the condition message names the cause |
| A MachineSet does not reach its replicas | `oc get machines -n openshift-machine-api`, then describe the machine that is stuck |
| A PVC stays `Pending` | Its events, and whether there is a default storage class. Some classes also wait until a pod uses the volume |

**Simulator:** ask for a PVC with a storage class that does not exist. Find the event that explains the problem without looking at your own YAML.

## Star charts

| Read | To learn |
|------|----------|
| [Install OpenShift on AWS](https://docs.redhat.com/en/documentation/openshift_container_platform/4.22/install-install_on_aws_intro_install_on_aws) | What the installer needs and what it creates |
| [alvarolop/ocp-on-aws](https://github.com/alvarolop/ocp-on-aws) | An automated installation to use or copy from |

## Done when

- [ ] All nodes are `Ready` and all cluster operators are `Available`
- [ ] There is a default storage class, and a test PVC works with it
- [ ] Both crews can log in
- [ ] You can answer the customer question in two minutes, without notes

**Next:** ⚪ [Mercury](../01-mercury/README.md).
