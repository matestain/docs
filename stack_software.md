# Stack de Software — Homelab + MATESTAIN
> Documento vivo. Refleja decisiones tomadas al 2026-05-23. Actualizar cuando cambien decisiones arquitectónicas.

---

## 1. Sistema base

| Componente | Tecnología | Notas |
|---|---|---|
| OS del server | TrueNAS Scale (última estable) | All-in-one: NAS + hypervisor + apps |
| Virtualización | KVM (integrado en TrueNAS Scale) | Para VMs con HAOS y staging |
| Contenedores | Docker nativo (TrueNAS Apps) | Para el resto de servicios |
| Imágenes preferidas | `linuxserver/*` o imagen oficial | Mantenimiento activo |
| Guest OS (VMs) | Ubuntu LTS o Debian stable | Estudiar alternativas para mejorar mantenimiento/rendimiento |

---

## 2. Homelab — Servicios

### 2.1 Core / Infraestructura

| Servicio | Imagen / Stack | Propósito |
|---|---|---|
| Tailscale | `tailscale/tailscale` | VPN zero-config, acceso remoto sin port-forwarding |
| Traefik | `traefik` | Reverse proxy interno |
| Vaultwarden | `vaultwarden/server` | Gestor de contraseñas self-hosted (compatible Bitwarden) |
| Uptime Kuma | `louislam/uptime-kuma` | Monitoreo HTTP de servicios |
| Beszel | `henrygd/beszel` | Monitoreo de recursos del servidor |

### 2.2 Domótica

| Servicio | Imagen / Stack | Propósito |
|---|---|---|
| Home Assistant OS | VM KVM (HAOS oficial) | Core de domótica, automatizaciones, HomeKit Bridge |
| Zigbee2MQTT | `koenkk/zigbee2mqtt` | Stack Zigbee via dongle Sonoff CC2652P |
| Mosquitto | `eclipse-mosquitto` | Broker MQTT para Zigbee2MQTT y otros |

### 2.3 Seguridad física / Cámaras

| Servicio | Imagen / Stack | Propósito |
|---|---|---|
| Frigate | `blakeblackshear/frigate` | NVR con detección IA, integrado a HA |

> **Nota:** Frigate corre en CPU-only en Fase 1 (4 cámaras activas). GPU se agrega cuando se escale a 8+ cámaras o se incorpore Ollama.

### 2.4 Productividad familiar

| Servicio | Imagen / Stack | Propósito |
|---|---|---|
| Immich | `ghcr.io/immich-app/immich` | Galería de fotos familiar, reemplazo parcial iCloud |
| Nextcloud | `linuxserver/nextcloud` | Sync de archivos cross-platform |
| Jellyfin | `linuxserver/jellyfin` | Streaming de media familiar |

### 2.5 Backup

| Componente | Tecnología | Propósito |
|---|---|---|
| Capa 1 — Snapshots continuos | ZFS nativo (TrueNAS) | Snapshot cada 15 min, replicación a disco externo |
| Capa 2 — Snapshot diario | ZFS send/receive | Rotación 7d / 4w / 12m, disco físico offsite |
| Capa 3 — Cloud criticals | `restic` o `rclone` + Backblaze B2 / Wasabi | ~50 GB, encriptación cliente-side, ~USD 5-10/mes |

---

## 3. MATESTAIN Startup — Servicios

### 3.1 Desarrollo

| Servicio | Imagen / Stack | Propósito |
|---|---|---|
| Gitea | `gitea/gitea` | Git interno, espejo opcional de GitHub |
| Forgejo Actions Runner | `forgejo/runner` | CI local (opcional, puede diferirse) |

### 3.2 Ambientes

| Ambiente | Tecnología | Propósito |
|---|---|---|
| Staging `plantwise` | VM KVM (Ubuntu LTS) | PostgreSQL + app en staging, aislada en MATESTAIN-DMZ |
| Sandbox dev (x2) | Containers o VMs según necesidad | Entornos desechables para desarrollo / pruebas |

### 3.3 Acceso de devs

| Componente | Tecnología | Notas |
|---|---|---|
| VPN devs | Tailscale con ACLs por VLAN | Devs ven solo `MATESTAIN-LAN` y `MATESTAIN-DMZ` |
| DNS interno | UCG-Ultra (`home.matestain.lan`) | Resolución de nombres interna |

---

## 4. Stack IA / Jarvis (Fase 4)

> Diferido. No es requisito para Fase 1. Se activa cuando el server tenga GPU instalada.

### 4.1 Infraestructura IA

| Servicio | Imagen / Stack | Propósito |
|---|---|---|
| Ollama | `ollama/ollama` | Servidor de LLMs locales (Llama 3.x, Qwen, etc.) |
| OpenWebUI | `ghcr.io/open-webui/open-webui` | Frontend web para Ollama |
| Qdrant | `qdrant/qdrant` | Vector DB para embeddings (Jarvis Files) |

### 4.2 Agentes

| Componente | Stack | Propósito |
|---|---|---|
| Jarvis Agent | Python worker en TrueNAS | Monitoreo de logs, alertas Telegram, acciones automáticas |
| Jarvis Files | Python + Qdrant + Tesseract/Docling | Curador de archivos, OCR, search semántico |
| Asistente de voz | HA Voice Assistant + Whisper local + Ollama | STT local, comandos simples; fallback a Claude API |

### 4.3 Integración Claude / MCP

| MCP Server | Origen | Expone |
|---|---|---|
| Home Assistant MCP | Oficial | Estados, servicios, histórico de HA |
| TrueNAS MCP | Community / custom | Pools, datasets, apps, replicación |
| Filesystem MCP | Standard | Gestión de archivos en datasets |
| PostgreSQL MCP | Standard | Queries y diagnóstico sobre staging |

> Todos los MCP servers corren detrás de Tailscale. Credenciales en Vaultwarden.

---

## 5. Lo que NO corre en este server

| Item | Razón |
|---|---|
| Sistema de detección de incendios | Hardware dedicado homologado. HA solo recibe notificación read-only |
| Servicios públicos via port-forwarding | Tailscale resuelve todo. Cero exposición de IP |
| Backup masivo a cloud en emergencia | Físicamente imposible. Sustituido por "modo película" quirúrgico |

---

## 6. Changelog

| Fecha | Cambio | Por |
|---|---|---|
| 2026-05-23 | Documento inicial | Lucas + Claude |
