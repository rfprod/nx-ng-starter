# nx-ng-starter

A modern, full-stack monorepo starter built with **Nx**, **Angular**, **Node.js**, and **Firebase**. Ship web, mobile, and desktop applications from a single repository with GraphQL, real-time database integration, and enterprise-grade tooling.

[![Nx](https://img.shields.io/badge/Nx-23-143055?logo=nx&logoColor=white)](https://nx.dev)
[![Angular](https://img.shields.io/badge/Angular-21-DD0031?logo=angular&logoColor=white)](https://angular.io)
[![Node.js](https://img.shields.io/badge/Node.js-24-339933?logo=node.js&logoColor=white)](https://nodejs.org)
[![NestJS](https://img.shields.io/badge/NestJS-12-FF0000?logo=nestjs&logoColor=white)](https://nestjs.com)
[![Firebase](https://img.shields.io/badge/Firebase-Cloud-FFA000?logo=firebase&logoColor=white)](https://firebase.google.com)
[![Git](https://img.shields.io/badge/git-2.43.0+-F1502F?logo=git&logoColor=orange)](https://git-scm.com/)
[![Bash](https://img.shields.io/badge/Bash-5.2.21+-121011?logo=gnu-bash&logoColor=white)](https://www.gnu.org/software/bash/)

[![Commitizen friendly](https://img.shields.io/badge/commitizen-friendly-brightgreen.svg)](http://commitizen.github.io/cz-cli/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Overview

**nx-ng-starter** is a starter template that eliminates boilerplate configuration for modern full-stack applications. It combines the monorepo power of **Nx** with the reactive paradigm of **Angular**, a scalable **Node.js** backend, and **Firebase** for authentication, database, and deployment.

Whether you're building a web application, a mobile app with **Capacitor**, a desktop app with **Electron**, or all three — this starter provides the foundation with best practices baked in.

## Key Features

- **Monorepo Architecture** — Manage multiple apps and libraries in one workspace using Nx
- **Full-Stack JavaScript/TypeScript** — Shared code between frontend and backend
- **Firebase Integration** — Firestore database, Realtime Database, Authentication, Cloud Functions, and Hosting
- **GraphQL Support** — Schema-driven API development with type safety
- **Multi-Platform** — Web, Android (Capacitor), and Desktop (Electron) from shared code
- **Docker Ready** — Containerized deployment for Node.js backend and services
- **Enterprise Tooling** — ESLint, Prettier, Vitest, and Cypress preconfigured
- **CI/CD Workflows** — GitHub Actions for automated testing and deployment
- **Real-Time Capabilities** — Firebase Realtime Database and Firestore for live data sync

## Related Projects

This project provides the application source code and Docker image builds used by **[k3s-workspace](https://github.com/rfprod/k3s-workspace)**, a Kubernetes infrastructure-as-code project that deploys containerized services from this repository into a local k3s cluster.

If you're interested in how this application is deployed and orchestrated in a Kubernetes environment, check out **[k3s-workspace README.md](https://github.com/rfprod/k3s-workspace/blob/main/README.md)**.

## Technology Stack

| Layer                 | Technology                                                                                        | Purpose                                                           |
| --------------------- | ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| **Frontend**          | [Angular](https://angular.io)                                                                     | The framework for building scalable web applications.             |
| **Frontend**          | [Angular Material](https://material.angular.io/)                                                  | Material design components for Angular.                           |
| **Frontend**          | [NgRx](https://ngrx.io/)                                                                          | User Interface state management.                                  |
| **Mobile**            | [Capacitor](https://capacitorjs.com/)                                                             | Cross-platform Android applications.                              |
| **Desktop**           | [Electron](https://www.electronjs.org/)                                                           | Cross-platform desktop applications.                              |
| **Backend**           | [NestJS](https://nestjs.com/)                                                                     | Node.js framework for building scalable server-side applications. |
| **Backend**           | [Apollo GraphQL Server](https://www.apollographql.com/docs/apollo-server/api/express-middleware/) | Type-safe API layer.                                              |
| **Documentation**     | [Compodoc](https://compodoc.github.io/compodoc/)                                                  | Documentation tool form Angular frontends and NestJS backends.    |
| **Quality Assurance** | [Vitest](https://vitest.dev/)                                                                     | Next generation unit testing framework.                           |
| **Quality Assurance** | [Cypress](https://www.cypress.io/)                                                                | Versatile browser testing framework.                              |
| **Database**          | [Firestore / Realtime Database](https://firebase.google.com/docs/database/rtdb-vs-firestore)      | Cloud-hosted database.                                            |
| **Authentication**    | [Firebase Auth](https://firebase.google.com/docs/auth/)                                           | User identity and access control.                                 |
| **Deployment**        | [Firebase Hosting & Cloud Functions](https://firebase.google.com/docs/hosting/functions)          | Serverless deployment infrastructure.                             |
| **Containerization**  | [Docker](https://www.docker.com/)                                                                 | Containerized services.                                           |
| **Build Tool**        | [Nx](https://nx.dev)                                                                              | Monorepo build orchestration.                                     |
| **Package Manager**   | [Yarn](https://www.npmjs.com/package/yarn)                                                        | Deterministic dependency management.                              |
| **CI/CD**             | [GitHub Actions](https://github.com/features/actions)                                             | Software workflow automation.                                     |

## Requirements

### Before setting up, ensure you have:

- [**Bash 5**](https://www.gnu.org/software/bash/)
- [**Node.js**](https://nodejs.org/)
- [**Yarn**](https://yarnpkg.com/)
- [**Git**](https://git-scm.com/)
- [**Firebase**](https://firebase.google.com)
- [**Docker**](https://www.docker.com/)

### Package managers:

- [Yarn](https://www.npmjs.com/package/yarn) - preferred for dependencies installation in the project root.
- [npm](https://www.npmjs.com/package/npm) - preferred for dependencies installation in the `functions` folder.

### Supported operating systems:

- [Debian based Linux](https://en.wikipedia.org/wiki/List_of_Linux_distributions#Debian-based) - `recommended`
  - check out [this dev setup instructions](https://github.com/rfprod/wdsdu) to facilitate setting up the dev environment;
  - given that the dev environment is set up, the command `yarn install:all:linux` should install everything needed to work with the project;
- [OSX](https://en.wikipedia.org/wiki/MacOS) - `should work due to its similarity to Linux`
  - one will have to figure out oneself how to set up the dev environment;
  - given that the dev environment is set up, the command `yarn install:all:osx` should install everything needed to work with the project;
  - the automation scripts support the OS with relatively high probability, but it has not been tested;
- [Windows](https://en.wikipedia.org/wiki/Microsoft_Windows) - `should work, but no guarantees`
  - one will have to figure out oneself how to set up the dev environment;
  - given that the dev environment is set up, the following commands should be used to install `shellcheck` via PowerShell;
    ```powershell
    iwr -useb get.scoop.sh | iex
    scoop install shellcheck
    ```
  - recommended shell: [Git for Windows](https://gitforwindows.org/) > `Git BASH`;
  - configure Git to use LF as a carriage return
    ```bash
    git config --global core.autocrlf false
    git config --global core.eol lf
    ```

## Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/rfprod/nx-ng-starter.git
cd nx-ng-starter
```

### 2. Install Dependencies, Setup Git Hooks, and Compile Workspace Executors

```bash
yarn setup
```

### 3. Configure Firebase (Required for Deployment)

Create a `.firebaserc` file in the root directory of your application containing your project configuration.

Examples:

- Firebase functions deployment [apps/api/.firebaserc](apps/api/.firebaserc);
- Firebase hosting configuration [apps/client/.firebaserc](apps/client/.firebaserc).

Create a `firebase.json` file in the root directory of your application containing relevant configuration.

Examples:

- Firebase functions deployment [apps/api/firebase.json](apps/api/firebase.json);
- Firebase hosting configuration [apps/client/firebase.json](apps/client/firebase.json).

### 4. Start Development

```bash
yarn start
```

This will start:

- **Web app**: http://localhost:4200
- **API server**: http://localhost:8080
- **Nx dev server**: Watches for changes and rebuilds automatically

### 5. Commit Changes

Follow the [Trunk Based Development methodology](https://trunkbaseddevelopment.com/) to propose changes to the `main` branch.

Using [commitizen cli](https://github.com/commitizen/cz-cli) is mandatory.

Provided all dependencies are installed, and [commitizen cli is installed as a global dependency](https://github.com/commitizen/cz-cli#conventional-commit-messages-as-a-global-utility), this command must be used.

```bash
git cz
```

## Command Discovery

### All Supported Commands

Find all supported commands:

```bash
npx nx run tools:help
```

### Running Applications

Find all supported `start` commands:

```bash
npx nx run tools:help --search start
```

### Building Applications

Find all supported `build` commands:

```bash
npx nx run tools:help --search build
```

### Running Tests

Find all supported `test` commands:

```bash
npx nx run tools:help --search test
```

### Deploying Applications

Find all supported `firebase` commands:

```bash
npx nx run tools:help --search firebase
```

### Building Containers

Find all supported `docker` commands:

```bash
npx nx run tools:help --search docker
```

## Running Envoy Unified Reverse Proxy

This section explains how to run the Envoy Unified Reverse Proxy locally with the `api-production` and `client-production` containers on a shared Docker network.

### Prerequisites

Built images:

- `rfprod/nx-ng-starter:api-production-latest`
- `rfprod/nx-ng-starter:agent-production-latest`
- `rfprod/nx-ng-starter:client-production-latest`
- `rfprod/nx-ng-starter:envoy-latest`

### Network Setup

The setup uses a shared Docker network named **`nx-ng-apps`** for container-to-container communication with `STRICT_DNS` resolution.

The [run script](tools/shell/docker/run.sh) creates the network automatically if it does not exist.

The script automatically:

- Creates the `nx-ng-apps` network if it doesn't exist
- Connects containers to the shared network
- Maps appropriate ports (8090 for Envoy, 8081 for client, 8080 for API)
- Exposes port 9901 for the Admin UI

### Running the Containers

While it is possible to operate containers manually, it is recommended to use existing scripts.

#### Start the API Backend

```bash
sudo bash tools/shell/docker/run.sh api-production
```

#### Start the Agent Backend

```bash
sudo bash tools/shell/docker/run.sh agent-production
```

#### Start the Web Client

```bash
sudo bash tools/shell/docker/run.sh client-production
```

#### Start the Envoy Proxy

```bash
sudo bash tools/shell/docker/run.sh envoy
```

#### Print `help` for all capabilities

```bash
sudo bash tools/shell/docker/run.sh ?
```

### Routing Configuration

The Envoy configuration (`.envoy/envoy.yml`) defines two routes:

| Route           | Destination                      | Cluster                                   | Prefix Rewrite |
| --------------- | -------------------------------- | ----------------------------------------- | -------------- |
| `/agent/events` | Agent events gateway (websocket) | `agent_backend` → `agent-production:8082` | `/api/events`  |
| `/agent/*`      | Agent REST backend               | `agent_backend` → `agent-production:8079` | `/api`         |
| `/api/events`   | API events gateway (websocket)   | `api_backend` → `api-production:8081`     | `/api/events`  |
| `/api/*`        | API REST backend                 | `api_backend` → `api-production:8080`     | `/api`         |
| `/`             | Web client                       | `web_client` → `client-production:8080`   | None           |

### Testing the Setup using localhost

#### Start all applications in separate teminals:

1. ##### Web API

```bash
yarn start:api
```

2. ##### Agent Backend

```bash
yarn start:agent
```

3. ##### Web Client

```bash
yarn start:client
```

4. ##### Envoy Proxy

First, build the container

```bash
sudo bash tools/shell/docker/build.sh envoy-local
```

Then run the container

```bash
yarn start:envoy
```

#### Verify connectivity

1. ##### Web API

```bash
curl -i http://localhost:8080/
```

or open [`http://localhost:8080/`](http://localhost:8080/) in your browser

2. ##### Agent Backend

```bash
curl -i http://localhost:8079/
```

or open [`http://localhost:8079/`](http://localhost:8079/) in your browser

3. ##### Web Client

```bash
curl -i http://localhost:4200/
```

or open [`http://localhost:4200/`](http://localhost:4200/) in your browser

4. ##### Envoy Proxy

`Envoy Admin`

```bash
curl -i http://localhost:9901/
```

or open [`http://localhost:9901/`](http://localhost:9901/) in your browser

`Web API`

```bash
curl -i http://localhost:8090/api/diagnostics
```

or open [`http://localhost:8090/api/diagnostics`](http://localhost:8090/api/diagnostics) in your browser

`Web API OpenAPI Docs`

```bash
curl -i http://localhost:8090/api-docs
```

or open [`http://localhost:8090/api-docs`](http://localhost:8090/api-docs) in your browser

`Agent Backend`

```bash
curl -i http://localhost:8090/agent/diagnostics
```

or open [`http://localhost:8090/agent/diagnostics`](http://localhost:8090/agent/diagnostics) in your browser

`Agent Backend OpenAPI Docs`

```bash
curl -i http://localhost:8090/agent-docs
```

or open [`http://localhost:8090/agent-docs`](http://localhost:8090/agent-docs) in your browser

`Web Client`

```bash
curl -i http://localhost:8090/
```

or open [`http://localhost:8090/`](http://localhost:8090/) in your browser

### Testing the Setup using containers

Run these checks after starting all containers. Requests to port `8090` go through Envoy, while port `9901` is the Envoy admin UI.

#### Access the Web Client

```bash
curl -i http://localhost:8090/
```

Returns the Angular UI from `client-production`.

#### Access the API Swagger Documentation

```bash
curl -i http://localhost:8090/api/
```

Returns the Swagger documentation from `api-production`, redirecting to `http://localhost:8090/api/index.html`.

#### Access the Agent REST Backend

```bash
curl -i http://localhost:8090/agent/
```

Routes to `agent-production` with the `/agent` prefix rewritten to `/api`. A `404` response from the agent means routing works but the path does not exist. A `503` response from Envoy means it cannot reach the container.

#### Verify the Events Websocket Routes

Each command sends a websocket upgrade request. A `101 Switching Protocols` response confirms the route and upgrade work.

API events gateway:

```bash
curl -i -N --max-time 5 \
  -H "Connection: Upgrade" \
  -H "Upgrade: websocket" \
  -H "Sec-WebSocket-Version: 13" \
  -H "Sec-WebSocket-Key: SGVsbG8sIHdvcmxkIQ==" \
  http://localhost:8090/api/events
```

Agent events gateway:

```bash
curl -i -N --max-time 5 \
  -H "Connection: Upgrade" \
  -H "Upgrade: websocket" \
  -H "Sec-WebSocket-Version: 13" \
  -H "Sec-WebSocket-Key: SGVsbG8sIHdvcmxkIQ==" \
  http://localhost:8090/agent/events
```

#### Check Cluster Endpoints in the Admin UI

```bash
curl http://localhost:9901/clusters
```

Lists each cluster and its endpoints. Confirm that `web_client`, `api_backend`, `api_events`, `agent_backend`, and `agent_events` point to `client-production:8080`, `api-production:8080`, `api-production:8081`, `agent-production:8079`, and `agent-production:8082`.

#### View Envoy Statistics

```bash
curl http://localhost:9901/stats
```

Returns Envoy's runtime counters. Connection and request counts per cluster show whether traffic is reaching each backend.

### Container Name Resolution

Inside the shared network, containers resolve each other by name:

- **`api-production`** → reaches the API REST backend (`8080`) and events gateway (`8081`)
- **`agent-production`** → reaches the agent REST backend (`8079`) and events gateway (`8082`)
- **`client-production`** → reaches the web client (`8080`)

This is enabled by Envoy's **STRICT_DNS** cluster type, which performs DNS lookups using the Docker embedded DNS resolver. Envoy re-resolves these names periodically, so a container that starts after Envoy is still picked up.

### Cleanup

Stop all containers:

```bash
sudo docker stop api-production agent-production client-production envoy
```

Remove the network (if no longer needed):

```bash
sudo docker network rm nx-ng-apps
```

## Workspace generators

### Library generators

#### backend `feature` library

```bash
npx nx generate backend-feature backend-<feature-name> --tags=scope:backend-<feature-name>,type:feature
```

#### frontend `feature` library

```bash
npx nx generate client-feature client-<feature-name> --tags=scope:client-<feature-name>,type:feature
```

#### frontend `ui` library

```bash
npx nx generate client-ui client-<feature-name> --tags=scope:client-<feature-name>,type:ui
```

#### frontend `data-access` library

```bash
npx nx generate client-store client-store-<feature-name> --tags=scope:client-store-<feature-name>,type:data-access
```

#### frontend `util` library

```bash
npx nx generate client-util client-util-<feature-name> --tags=scope:client-util-<feature-name>,type:util
```

### Audit module boundaries

```bash
npx nx generate module-boundaries
```

### Build the dependency graph

```bash
npx nx dep-graph
```

## GitBook documentation

The GitBook documentation is generated based on this GitHub repo.

- [GitBook documentation](https://rfprod.gitbook.io/nx-ng-starter/)

## Firebase deployments

Application deployments and autogenerated engineering documentation.

- [Client](https://nx-ng-starter.web.app)
- [Elements](https://nx-ng-starter-elements.web.app)
- [Documentation](https://nx-ng-starter-documentation.web.app)
  - [Compodoc](https://nx-ng-starter-documentation.web.app/assets/compodoc/index.html)
  - [Unit test reports](https://nx-ng-starter-documentation.web.app/assets/coverage/index.html)
  - [E2E test reports](https://nx-ng-starter-documentation.web.app/assets/cypress/index.html)
  - [Changelogs](https://nx-ng-starter-documentation.web.app/assets/changelog/index.html)

## General Tooling

This project was generated using [Nx](https://nx.dev).

- [Nx Documentation](https://nx.dev)
- [30-minute video showing all Nx features](https://nx.dev/getting-started/what-is-nx)
- [Interactive Tutorial](https://nx.dev/tutorial/01-create-application)

## How to contribute to this project?

Refer to the [CONTRIBUTING.md](CONTRIBUTING.md) file for guidelines.

---

**Good luck!** 👍
