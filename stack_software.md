# Software Stack — Homelab + MATESTAIN
> Living document. Reflects decisions made as of 2026-05-23. Update when architectural decisions change.

---

## 1. Base system

| Component | Technology | Notes |
|---|---|---|
| Server OS | TrueNAS Scale (latest stable) | All-in-one: NAS + hypervisor + apps |
| Virtualization | KVM (built into TrueNAS Scale) | For VMs running HAOS and staging |
| Containers | Native Docker (TrueNAS Apps) | For the rest of the services |
| Preferred images | `linuxserver/*` or official image | Actively maintained |
| Guest OS (VMs) | Ubuntu LTS or Debian stable | Evaluate alternatives to improve maintainability/performance |

---

## 2. Homelab — Services

### 2.1 Core / Infrastructure

| Service | Image / Stack | Purpose |
|---|---|---|
| Tailscale | `tailscale/tailscale` | Zero-config VPN, remote access without port-forwarding |
| Traefik | `traefik` | Internal reverse proxy |
| Vaultwarden | `vaultwarden/server` | Self-hosted password manager (Bitwarden-compatible) |
| Uptime Kuma | `louislam/uptime-kuma` | HTTP service monitoring |
| Beszel | `henrygd/beszel` | Server resource monitoring |

### 2.2 Home automation

| Service | Image / Stack | Purpose |
|---|---|---|
| Home Assistant OS | KVM VM (official HAOS) | Home automation core, automations, HomeKit Bridge |
| Zigbee2MQTT | `koenkk/zigbee2mqtt` | Zigbee stack via Sonoff CC2652P dongle |
| Mosquitto | `eclipse-mosquitto` | MQTT broker for Zigbee2MQTT and others |

### 2.3 Physical security / Cameras

| Service | Image / Stack | Purpose |
|---|---|---|
| Frigate | `blakeblackshear/frigate` | AI-detection NVR, integrated with HA |

> **Note:** Frigate runs CPU-only in Phase 1 (4 active cameras). GPU is added when scaling to 8+ cameras or when Ollama is added.

### 2.4 Family productivity

| Service | Image / Stack | Purpose |
|---|---|---|
| Immich | `ghcr.io/immich-app/immich` | Family photo gallery, partial iCloud replacement |
| Nextcloud | `linuxserver/nextcloud` | Cross-platform file sync |
| Jellyfin | `linuxserver/jellyfin` | Family media streaming |

### 2.5 Backup

| Component | Technology | Purpose |
|---|---|---|
| Layer 1 — Continuous snapshots | Native ZFS (TrueNAS) | Snapshot every 15 min, replication to external disk |
| Layer 2 — Daily snapshot | ZFS send/receive | 7d / 4w / 12m rotation, offsite physical disk |
| Layer 3 — Cloud criticals | `restic` or `rclone` + Backblaze B2 / Wasabi | ~50 GB, client-side encryption, ~USD 5-10/month |

---

## 3. MATESTAIN Startup — Services

### 3.1 Development

| Service | Image / Stack | Purpose |
|---|---|---|
| Gitea | `gitea/gitea` | Internal git, optional GitHub mirror |
| Forgejo Actions Runner | `forgejo/runner` | Local CI (optional, can be deferred) |

### 3.2 Environments

| Environment | Technology | Purpose |
|---|---|---|
| `plantwise` staging | KVM VM (Ubuntu LTS) | PostgreSQL + app in staging, isolated in MATESTAIN-DMZ |
| Dev sandbox (x2) | Containers or VMs as needed | Disposable environments for development / testing |

### 3.3 Dev access

| Component | Technology | Notes |
|---|---|---|
| Dev VPN | Tailscale with per-VLAN ACLs | Devs only see `MATESTAIN-LAN` and `MATESTAIN-DMZ` |
| Internal DNS | UCG-Ultra (`home.matestain.lan`) | Internal name resolution |

---

## 4. AI / Jarvis Stack (Phase 4)

> Deferred. Not required for Phase 1. Activates once the server has a GPU installed.

### 4.1 AI Infrastructure

| Service | Image / Stack | Purpose |
|---|---|---|
| Ollama | `ollama/ollama` | Local LLM server (Llama 3.x, Qwen, etc.) |
| OpenWebUI | `ghcr.io/open-webui/open-webui` | Web frontend for Ollama |
| Qdrant | `qdrant/qdrant` | Vector DB for embeddings (Jarvis Files) |

### 4.2 Agents

| Component | Stack | Purpose |
|---|---|---|
| Jarvis Agent | Python worker on TrueNAS | Log monitoring, Telegram alerts, automated actions |
| Jarvis Files | Python + Qdrant + Tesseract/Docling | File curation, OCR, semantic search |
| Voice assistant | HA Voice Assistant + local Whisper + Ollama | Local STT, simple commands; fallback to Claude API |

### 4.3 Claude / MCP Integration

| MCP Server | Origin | Exposes |
|---|---|---|
| Home Assistant MCP | Official | HA states, services, history |
| TrueNAS MCP | Community / custom | Pools, datasets, apps, replication |
| Filesystem MCP | Standard | File management on datasets |
| PostgreSQL MCP | Standard | Queries and diagnostics on staging |

> All MCP servers run behind Tailscale. Credentials in Vaultwarden.

---

## 5. What does NOT run on this server

| Item | Reason |
|---|---|
| Fire detection system | Dedicated certified hardware. HA only receives read-only notifications |
| Public services via port-forwarding | Tailscale handles all of it. Zero IP exposure |
| Mass cloud backup in an emergency | Physically impossible. Replaced by a surgical "movie mode" |

---

## 6. Changelog

| Date | Change | By |
|---|---|---|
| 2026-05-23 | Initial document | Lucas + Claude |
