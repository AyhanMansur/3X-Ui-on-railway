<div align="center">
<img width="1376" height="768" alt="Gemini_Generated_Image_g5bl74g5bl74g5bl" src="https://github.com/user-attachments/assets/53c37882-55fd-4a7f-8917-a8c99a23469b" />
<a href="https://github.com/AyhanMansur/3X-Ui-on-railway">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=22&pause=1200&color=24C6DC&center=true&vCenter=true&width=700&lines=3X-UI+on+Railway;Docker+%2B+Nginx+%2B+TCP+Proxy;WS+%7C+HTTPUpgrade+%7C+Reality+%7C+gRPC;50+inbound+routes+behind+one+port" alt="Typing animation"/>
</a>

<br/>

[![3X-UI](https://img.shields.io/badge/3X--UI-v3.12.0-blue?logo=github)](https://github.com/MHSanaei/3x-ui)
[![Docker](https://img.shields.io/badge/Based-Docker-2496ED?logo=docker&logoColor=white)](https://www.docker.com)
[![Railway](https://img.shields.io/badge/Deploy-Railway-0B0D0E?logo=railway)](https://railway.app)
[![Telegram](https://img.shields.io/badge/Telegram-ayhandeveloper-26A5E4?logo=telegram&logoColor=white)](https://t.me/ayhandeveloper)
[![Star](https://img.shields.io/github/stars/AyhanMansur/3X-Ui-on-railway?style=social)](https://github.com/AyhanMansur/3X-Ui-on-railway/)
[![Fork](https://img.shields.io/github/forks/AyhanMansur/3X-Ui-on-railway?style=social)](https://github.com/AyhanMansur/3X-Ui-on-railway/)

</div>

---

## 🌟 About the Project

**3X-Ui-on-railway** runs the **3X-UI** panel with **Docker** on **Railway** — no VPS and no dedicated server required. **Nginx** sits in front of the panel and manages all web traffic (panel, subscription link, and WS/HTTPUpgrade inbounds) from a single public address on port 443. For protocols that require direct TCP (Reality, xHTTP, gRPC), **Railway TCP Proxy** on port `8080` is used.

> 💡 **Why this structure?** Railway web services only expose ports 80/443 publicly. With Nginx, **50 inbounds** sit behind one address, and for direct traffic, a separate TCP Proxy connects to the core.

> ⚡🧑‍💻 Join the Telegram channel for news and tutorials: **[@ayhandeveloper](https://t.me/ayhandeveloper)**

---

## 🔥 Features

| | Feature | Description |
|:-:|---|---|
| ⚡ | **3X-UI v3.12.0** | Official and up-to-date 3X-UI version |
| 🛡️ | **Nginx Reverse Proxy** | Manages routes and web protocols behind a single port |
| 🔌 | **Railway TCP Proxy** | Direct path on port `8080` for Reality / xHTTP / gRPC |
| 🔀 | **50 inbound routes** | From `/in1` (internal port 8001) to `/in50` (internal port 8050) |
| 🔄 | **WS and HTTPUpgrade** | Full support on internal ports 8001 to 8050 |
| 🧿 | **TCP Reality and xHTTP** | Direct support on port 8080 |
| 📑 | **Panel and Subscription** | `/managepanel/` path for the panel and `/sub/` for the subscription link |
| 🌐 | **Real IP behind CDN** | Detects the user's real IP; works only with a personal domain behind a CDN |

---

## ⚡ Quick Start

1. **Fork** this repository.
2. Create a new project on [Railway](https://railway.app/) and click **Deploy from GitHub repo**.
3. Select your forked repository and wait for the build to finish.
4. From **Settings › Networking**, generate a domain (**Generate Domain**) and set its port to **`3000`**.
5. Open the panel:

```text
https://your-app.up.railway.app/managepanel/
```

6. Log in with the default credentials and **change them right now**:

| | Default Value |
|---|---|
| Username | `admin` |
| Password | `admin` |

> 🚨 **The panel is public with the default password.** Anyone who knows the address can log in. Before creating any config, change the username and password in **Panel Settings**.

```mermaid
flowchart LR
    U[👤 User] -->|443| R[🚂 Railway Domain]
    R --> N[🛡️ Nginx :3000]
    N -->|/managepanel/| P[🧩 3X-UI Panel]
    N -->|/sub/| S[📑 Subscription :2096]
    N -->|/in1 to /in50| I[🔀 Inbounds :8001-8050]
    U -->|TCP Proxy| T[🔌 Railway TCP Proxy]
    T --> X[🧿 Reality / xHTTP / gRPC :8080]
```

---

## 🛠️ Route Map

| Route / Port | Internal Destination | Purpose |
|---|---|---|
| `/managepanel/` | `127.0.0.1:3000` | 3X-UI management dashboard |
| `/sub/` | `127.0.0.1:2096` | Retrieve client subscription link |
| `/in1` to `/in50` | `127.0.0.1:8001` to `8050` | WS / HTTPUpgrade inbounds via Nginx |
| **Port 8080** | `127.0.0.1:8080` | Direct inbound via Railway TCP Proxy |

---

## 🔒 Inbound Setup Guide

### 1️⃣ Routes `/in1` to `/in50` (WS / HTTPUpgrade)

For the 50 inbounds behind Nginx (internal ports `8001` to `8050`):

- **Transport:** `WebSocket` or `HTTPUpgrade`
- **Security in panel:** must be **`none`** (TLS is handled by the Railway/CDN layer)
- **Path:** `/in1` for port 8001, `/in2` for 8002, and so on
- **Host settings** (the **Add Host** button in the panel):
  - **Address / Host:** Railway domain, e.g. `your-app.up.railway.app`
  - **Port:** `443`
  - **Security / TLS:** on
  - **SNI:** the same Railway domain

### 2️⃣ Port `8080` (Direct connection via TCP Proxy)
---
Port `8080` is reserved for transport-layer protocols.
---
**Step 1: Enable TCP Proxy in Railway**

1. In your Railway project, go to **Settings › Networking**.
2. Click **Add TCP Proxy**.
3. Set the internal port to **`8080`**.
4. Copy the TCP Proxy domain (e.g. `domain.proxy.rlwy.net`) and the assigned port (e.g. `12345`).
---
**Step 2: Configure Host in the Panel**

1. In the panel, edit the inbound on port `8080` and click **Add Host**.
2. **Address / Host:** the TCP Proxy domain
3. **Port:** the port provided by TCP Proxy

**Usable modes on port 8080**
---
| Mode | Settings |
|---|---|
| 🔴 **TCP Reality** | Transport: `TCP` · Security: `Reality` · SNI: a valid domain such as `yahoo.com` or `cloudflare.com` |
| 🟢 **xHTTP Reality** | Transport: `xHTTP` · Path: `/` · Security: `Reality` |
| 🔵 **Trojan gRPC Reality** ⚡ | Protocol: `Trojan` · Transport: `gRPC` · gRPC Mode: `Multi` · Service Name: `/` · Security: `Reality` |

---

## 🧬 Sample Link and Client Settings

<details>
<summary><b>VLESS over WebSocket (behind Nginx)</b></summary>

<br/>

```text
vless://[UUID]@[PUBLIC_DOMAIN]:443?type=ws&security=tls&host=[PUBLIC_DOMAIN]&path=%2Fin1&sni=[PUBLIC_DOMAIN]#WS_Inbound_Sample
```

Equivalent `streamSettings` in the client core:

```json
"streamSettings": {
  "network": "ws",
  "security": "tls",
  "tlsSettings": { "serverName": "[PUBLIC_DOMAIN]" },
  "wsSettings": {
    "path": "/in1",
    "headers": { "Host": "[PUBLIC_DOMAIN]" }
  }
}
```

</details>

<details>
<summary><b>Trojan gRPC Reality (via TCP Proxy)</b></summary>

<br/>

```text
trojan://[PASSWORD]@[TCP_PROXY_DOMAIN]:[TCP_PROXY_PORT]?type=grpc&mode=multi&serviceName=%2F&security=reality&pbk=[PUBLIC_KEY]&fp=chrome&sni=[SNI_DOMAIN]#Trojan_gRPC_Sample
```

</details>

---

## 📁 Project Structure

```text
3X-Ui-on-railway/
├── Dockerfile            # Docker image including Nginx and 3X-UI
├── nginx.conf.template   # Nginx configuration template (routes and Real IP)
├── start.sh              # Run script: configure panel, generate nginx.conf, and start
└── README.md
```

<details>
<summary><b>⚙️ What <code>start.sh</code> does</b></summary>

<br/>

1. Sets port **`3000`** for the Railway entrypoint (the panel and all routes are available on this port)
2. Sets the panel path to `/managepanel/`
3. Generates `nginx.conf` from `nginx.conf.template`
4. Runs 3X-UI in the background, then starts Nginx

</details>

---

## 🛡 Security and Important Notes

- 🔑 **Change the default `admin/admin` password immediately.** You can also change the panel path from `/managepanel/` to something else.
- 💾 **Persist your data.** If you don't attach a Railway Volume, settings and clients may be lost after each deploy. Attach a Volume to the panel database path (usually `/etc/x-ui`) and take backups from the panel.
- 💸 **Monitor your Railway usage and costs.** Proxy traffic is billed to your account.
- 📜 **Review Railway's Terms of Service** yourself. You are responsible for your use of the service.
- 🔄 **Updating:** To get a new 3X-UI version, rebuild the image.

---

## ⚠️ Limitations

- Railway only exposes ports 80/443 for web services; everything else must go through **TCP Proxy**.
- Each TCP Proxy has its own random domain and port; if you delete and recreate it, you must update the Host in the panel.
- The Real IP feature only works when using a personal domain behind a CDN, not the `up.railway.app` domain.

---

## 🔗 **Useful Links**

| Resource | Address |
|---|---|
| This project's repository | [AyhanMansur/3X-Ui-on-railway](https://github.com/AyhanMansur/3X-Ui-on-railway) |
| Main 3X-UI panel | [MHSanaei/3x-ui](https://github.com/MHSanaei/3x-ui) |
| Railway platform | [railway.app](https://railway.app/) |
| Telegram channel | [@ayhandeveloper](https://t.me/ayhandeveloper) |

---

<details>
<summary><b>🇬🇧 English quick start</b></summary>

<br/>

**3X-Ui-on-railway** runs the 3X-UI panel on Railway with Docker and an Nginx reverse proxy. Web traffic (panel, subscription, 50 WS/HTTPUpgrade inbounds) goes through one public HTTPS domain; Reality / xHTTP / gRPC on port `8080` goes through Railway TCP Proxy.

1. Fork this repo and deploy it on Railway (**Deploy from GitHub repo**).
2. In **Settings › Networking** generate a domain with target port `3000`, then open `https://your-app.up.railway.app/managepanel/`.
3. Log in with `admin` / `admin` and **change the credentials immediately**.
4. WS / HTTPUpgrade inbounds: ports `8001–8050`, paths `/in1–/in50`, panel security `none`; client host = your Railway domain, port `443`, TLS on.
5. Reality / xHTTP / gRPC: use inbound port `8080`, add a Railway **TCP Proxy** for `8080`, and use its domain and port as the host in the panel.

</details>

---

## 🤝 **Contributing!**

* Open an **Issue**
* Send a **Pull Request**
* Or give a **Star** ⭐ so others can find it too!

---

## 📜 **License**

This project is released under the **MIT** license: free to use, modify, and distribute.

---

<p align="center">
  <b>Made with ❤️ by Ayhan Mansur</b><br/>
  <sub>No VPS; just a container and a bit of creativity ✨</sub>
</p>
