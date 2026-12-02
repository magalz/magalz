# Icon Attribution & Licenses

All technology icons embedded inside `assets/profile/toolkit/*.svg` are vendored locally from pinned upstream commits with zero runtime CDN requests. Exact SHA-256 digests and upstream paths are recorded in [`assets/profile/icons/revisions.json`](../assets/profile/icons/revisions.json).

## Pinned Upstream Sources

| Source | Repository | Pinned Commit SHA | License | Local License File |
| :--- | :--- | :--- | :--- | :--- |
| **Devicon** | `devicons/devicon` | `32fe1d3b3f36ad11f90ab94f7db59738139c2bf6` | MIT | [`DEVICON-LICENSE.txt`](../assets/profile/icons/DEVICON-LICENSE.txt) |
| **Lobe Icons** | `lobehub/lobe-icons` | `5034719d101444e1e5931831bdc1a858c9111f8a` | MIT | [`LOBE-ICONS-LICENSE.txt`](../assets/profile/icons/LOBE-ICONS-LICENSE.txt) |
| **Simple Icons** | `simple-icons/simple-icons` | `94f1d4f0b5290f62551268b1283b5a120c135763` | CC0-1.0 | [`SIMPLE-ICONS-LICENSE.txt`](../assets/profile/icons/SIMPLE-ICONS-LICENSE.txt) |

## Vendored Icons (25 Total)

| Technology | Local File | Source | Upstream Path | License |
| :--- | :--- | :--- | :--- | :--- |
| Go | `assets/profile/icons/go.svg` | Devicon | `icons/go/go-original-wordmark.svg` | MIT |
| TypeScript | `assets/profile/icons/typescript.svg` | Devicon | `icons/typescript/typescript-original.svg` | MIT |
| JavaScript | `assets/profile/icons/javascript.svg` | Devicon | `icons/javascript/javascript-original.svg` | MIT |
| Node.js | `assets/profile/icons/nodejs.svg` | Devicon | `icons/nodejs/nodejs-original.svg` | MIT |
| Python | `assets/profile/icons/python.svg` | Devicon | `icons/python/python-original.svg` | MIT |
| Kotlin | `assets/profile/icons/kotlin.svg` | Devicon | `icons/kotlin/kotlin-original.svg` | MIT |
| C++ | `assets/profile/icons/cplusplus.svg` | Devicon | `icons/cplusplus/cplusplus-original.svg` | MIT |
| Rust | `assets/profile/icons/rust.svg` | Devicon | `icons/rust/rust-original.svg` | MIT |
| Claude | `assets/profile/icons/claude.svg` | Lobe Icons | `packages/static-svg/icons/claude-color.svg` | MIT |
| Gemini | `assets/profile/icons/gemini.svg` | Lobe Icons | `packages/static-svg/icons/gemini-color.svg` | MIT |
| OpenAI | `assets/profile/icons/openai.svg` | Lobe Icons | `packages/static-svg/icons/openai.svg` | MIT |
| Git | `assets/profile/icons/git.svg` | Devicon | `icons/git/git-original.svg` | MIT |
| GitHub | `assets/profile/icons/github.svg` | Devicon | `icons/github/github-original.svg` | MIT |
| VS Code | `assets/profile/icons/vscode.svg` | Devicon | `icons/vscode/vscode-original.svg` | MIT |
| Linux | `assets/profile/icons/linux.svg` | Devicon | `icons/linux/linux-plain.svg` | MIT |
| Wireshark | `assets/profile/icons/wireshark.svg` | Simple Icons | `icons/wireshark.svg` | CC0-1.0 |
| Docker | `assets/profile/icons/docker.svg` | Devicon | `icons/docker/docker-original.svg` | MIT |
| Podman | `assets/profile/icons/podman.svg` | Devicon | `icons/podman/podman-original.svg` | MIT |
| GitHub Actions | `assets/profile/icons/githubactions.svg` | Devicon | `icons/githubactions/githubactions-original.svg` | MIT |
| AWS | `assets/profile/icons/aws.svg` | Devicon | `icons/amazonwebservices/amazonwebservices-original.svg` | MIT |
| Google Cloud | `assets/profile/icons/gcp.svg` | Devicon | `icons/googlecloud/googlecloud-original.svg` | MIT |
| Azure | `assets/profile/icons/azure.svg` | Devicon | `icons/azure/azure-original.svg` | MIT |
| Kubernetes | `assets/profile/icons/kubernetes.svg` | Devicon | `icons/kubernetes/kubernetes-original.svg` | MIT |
| Terraform | `assets/profile/icons/terraform.svg` | Devicon | `icons/terraform/terraform-original.svg` | MIT |
| MongoDB | `assets/profile/icons/mongodb.svg` | Devicon | `icons/mongodb/mongodb-original.svg` | MIT |

## Sanitization & Contrast Adjustments

Before embedding into dark `#0E1015` toolkit tiles, `scripts/svg-templates.mjs` strips XML prologs, comments, nested `<title>`/`<desc>`, and scopes internal `id` / `url(#...)` references per icon. Monochrome/dark icons (`rust`, `linux`, `github`, `openai`, `wireshark`, and the dark wordmark strokes in `aws`) receive dark-surface contrast fills (`#F2EFE9`, `#F4974E`, or `#38BDF8`) while preserving original geometry.

## Trademark & Non-Affiliation Notice

All product names, logos, and brand marks are property of their respective owners. Their use in this personal profile indicates technical familiarity and ecosystem experience only, and does not imply endorsement, sponsorship, or affiliation.
