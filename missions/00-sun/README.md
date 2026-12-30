# ☀️ Sun: the OpenShift cluster

> [!NOTE]
> **Did you know?** The Sun holds [99.8 % of the mass of the solar system](https://science.nasa.gov/sun/facts/). Everything else just orbits it.

## Why it matters

OpenShift AI uses the nodes, storage, network and users of OpenShift. Start with a healthy cluster, and learn how to tell that it is healthy.

When something fails later in the journey, the cause is often here.

**Before you launch:** install the `oc` CLI ([download](https://mirror.openshift.com/pub/openshift-v4/clients/ocp/stable-4.22/)).

## What you should be able to explain

- What the installer creates for you on AWS, and what a MachineSet does
- What a cluster operator is, and how it differs from an operator that you install yourself
- What a default storage class is for, and which later missions depend on it
- Why AI workloads need larger workers than a typical web application

## Your challenge

### ⚙️ Platform crew leads

1. **Get a cluster.** Install one on AWS, or use one that is already installed. You need to be its administrator.
2. **Prove that it is healthy.** Check the nodes, the cluster operators and the default storage class.
3. **Install cert-manager.** It creates and renews certificates, and later missions need it. `ocp-on-aws` installs it for you.

### 💻 App crew helps

1. **Log in to the cluster.** Create a new project, or check that you can edit one that already exists.

## 🧭 Not sure where to start?

Getting a cluster is not part of this training, so here you have every step. Choose one option. The rest of the journey needs OpenShift 4.22, at least 3 workers of the size of `m6a.4xlarge` (16 vCPU and 64 GiB), and a user that is `cluster-admin`.

### Option A — Red Hatters: an empty AWS account + `ocp-on-aws`

1. In the [Red Hat Demo Platform](https://catalog.demo.redhat.com/catalog?item=babylon-catalog-prod/sandboxes-gpte.sandbox-open.prod), order **Red Hat Open Environments** > **AWS Blank Open Environment**. Wait for the email with the AWS access key, the secret key and the Route 53 domain.
2. Copy your pull secret from the [OpenShift Cluster Manager](https://console.redhat.com/openshift/downloads#tool-pull-secret).
3. Clone [alvarolop/ocp-on-aws](https://github.com/alvarolop/ocp-on-aws) and copy the example files:

   ```bash
   git clone https://github.com/alvarolop/ocp-on-aws.git
   cd ocp-on-aws
   cp aws-ocp4-config aws-ocp4-config-labs
   cp auth/group-cluster-admins.yaml.example auth/group-cluster-admins.yaml
   ```

4. Choose the password of the administrator. The user is always `redhat`, so it is easier to help each other. Write your password between the quotes, without spaces:

   ```bash
   export K_DEFAULT_PASSWD=''
   htpasswd -c -b -B auth/users.htpasswd redhat "$K_DEFAULT_PASSWD"
   ```

   Use the same terminal to install the cluster, because the installer reads the password too. The command `htpasswd` comes in the package `httpd-tools`.

   > [!NOTE]
   > Your cluster is on the internet, so do not use the password of the examples: everybody can read it. To add a normal user for the app crew, run `htpasswd -B auth/users.htpasswd app`.

5. Fill in these values in `aws-ocp4-config-labs`:

   | Variable | Value |
   |----------|-------|
   | `RHPDS_TOP_LEVEL_ROUTE53_DOMAIN` | Domain from the email, without the leading dot |
   | `AWS_ACCESS_KEY_ID` / `AWS_SECRET_ACCESS_KEY` | Credentials from the email |
   | `AWS_DEFAULT_REGION` | The region closest to you (default `eu-central-1`) |
   | `RHOCM_PULL_SECRET` | Your pull secret, between single quotes |
   | `WORKER_REPLICAS` | `3` *(the default, `1`, is too small for OpenShift AI and its operators)* |

6. Install the cluster:

   ```bash
   ./aws-ocp4-install.sh ./aws-ocp4-config-labs
   ```

> [!CAUTION]
> `aws-ocp4-config-labs` contains your AWS keys and pull secret: never commit it. Keep the installation directory too, because the script that destroys the cluster needs it. Stop or destroy the cluster when you are not using it.

### Option B — Red Hatters: a cluster that is already installed

Short of time? Order an [OpenShift cluster on AWS](https://catalog.demo.redhat.com/catalog/babylon-catalog-prod?item=babylon-catalog-prod/published.ocp4-cluster.prod) from the Red Hat Demo Platform. You skip the installation, and start with the second task of the challenge.

Choose the version and the size in the order form. When the cluster is ready, check that your user is `cluster-admin`:

```bash
oc auth can-i '*' '*' --all-namespaces
```

### Option C — Everyone else: bring your own cluster

Use any cluster with the version, the size and the access above. If you do not have one, follow the [Installing on AWS IPI](https://docs.redhat.com/en/documentation/openshift_container_platform/4.22/install-install_on_aws_intro_install_on_aws) documentation and return here once the cluster is up.

## 🆘 Houston, we have a problem

| Symptom | Where to look first |
|---------|---------------------|
| A cluster operator is `Degraded` | `oc describe clusteroperator <name>`: the condition message names the cause |
| A PVC stays `Pending` | Its events, and whether there is a default storage class. Some classes also wait until a pod uses the volume |

## Star charts

| Read | To learn |
|------|----------|
| [cert-manager on OpenShift](https://github.com/alvarolop/ocp-secured-integration#2-cert-manager) | How to install it, and how to give the cluster trusted certificates |
| [Add users after the installation](https://github.com/alvarolop/ocp-on-aws#annex-add-users-to-ocp-cluster-after-install) | How to give the app crew its own user |

## Done when

- [ ] All nodes are `Ready` and all cluster operators are `Available`
- [ ] There is a default storage class, and a test PVC works with it
- [ ] The three pods of the `cert-manager` namespace are running
- [ ] The app crew can log in with its own user, and has a project where it can work

**Next:** ⚪ [Mercury](../01-mercury/README.md).
