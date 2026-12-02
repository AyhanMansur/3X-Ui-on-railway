<div align="center">
<img width="1376" height="768" alt="Gemini_Generated_Image_g5bl74g5bl74g5bl" src="https://github.com/user-attachments/assets/53c37882-55fd-4a7f-8917-a8c99a23469b" />
<a href="https://github.com/AyhanMansur/3X-Ui-on-railway">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=22&pause=1200&color=24C6DC&center=true&vCenter=true&width=700&lines=3X-UI+on+Railway;Docker+%2B+Nginx+%2B+TCP+Proxy;WS+%7C+HTTPUpgrade+%7C+Reality+%7C+gRPC;50+inbound+routes+behind+one+port" alt="Typing animation"/>
</a>

<br/>

[![3X-UI](https://img.shields.io/badge/3X--UI-v3.12.0-blue?logo=github)](https://github.com/MHSanaei/3x-ui)
[![Docker](https://img.shields.io/badge/Based-Docker-2496ED?logo=docker&logoColor=white)](https://www.docker.com)
[![Railway](https://img.shields.io/badge/Deploy-Railway-0B0D0E?logo=railway)](https://railway.app)
[![License](https://img.shields.io/badge/License-MIT-yellow)](https://github.com/AyhanMansur/3X-Ui-on-railway/blob/main/LICENSE)
[![Telegram](https://img.shields.io/badge/Telegram-ayhandeveloper-26A5E4?logo=telegram&logoColor=white)](https://t.me/ayhandeveloper)
[![Star](https://img.shields.io/github/stars/AyhanMansur/3X-Ui-on-railway?style=social)](https://github.com/AyhanMansur/3X-Ui-on-railway/)
[![Fork](https://img.shields.io/github/forks/AyhanMansur/3X-Ui-on-railway?style=social)](https://github.com/AyhanMansur/3X-Ui-on-railway/)

</div>

---

## 🌟 درباره پروژه

**3X-Ui-on-railway** پنل **3X-UI** را با **Docker** روی **Railway** اجرا می‌کند؛ بدون VPS و بدون سرور اختصاصی. **Nginx** جلوی پنل قرار می‌گیرد و همه‌ی ترافیک وب (پنل، لینک اشتراک و inboundهای WS/HTTPUpgrade) را از یک آدرس عمومی روی پورت 443 مدیریت می‌کند. برای پروتکل‌هایی که TCP مستقیم می‌خواهند (Reality، xHTTP، gRPC) از **Railway TCP Proxy** روی پورت `8080` استفاده می‌شود.

> 💡 **چرا این ساختار؟** سرویس‌های وب Railway فقط پورت 80/443 را عمومی می‌کنند. با Nginx، **۵۰ inbound** پشت یک آدرس قرار می‌گیرند و برای ترافیک مستقیم، TCP Proxy جداگانه به هسته وصل می‌شود.

> ⚡🧑‍💻 برای اخبار و آموزش‌ها به کانال تلگرام بپیوندید: **[@ayhandeveloper](https://t.me/ayhandeveloper)**

---

## 🔥 ویژگی‌ها

| | ویژگی | توضیح |
|:-:|---|---|
| ⚡ | **3X-UI v3.12.0** | نسخه‌ی رسمی و به‌روز 3X-UI |
| 🛡️ | **Nginx Reverse Proxy** | مدیریت مسیرها و پروتکل‌های وب پشت یک پورت |
| 🔌 | **Railway TCP Proxy** | مسیر مستقیم پورت `8080` برای Reality / xHTTP / gRPC |
| 🔀 | **۵۰ مسیر inbound** | از `/in1` (پورت داخلی 8001) تا `/in50` (پورت داخلی 8050) |
| 🔄 | **WS و HTTPUpgrade** | پشتیبانی کامل روی پورت‌های داخلی 8001 تا 8050 |
| 🧿 | **TCP Reality و xHTTP** | پشتیبانی مستقیم روی پورت 8080 |
| 📑 | **پنل و اشتراک** | مسیر `/managepanel/` برای پنل و `/sub/` برای لینک اشتراک |
| 🌐 | **Real IP پشت CDN** | تشخیص آی‌پی واقعی کاربر؛ فقط با دامنه‌ی شخصی پشت CDN کار می‌کند |

---

## ⚡ شروع سریع

۱. این مخزن را **Fork** کنید.
۲. در [Railway](https://railway.app/) یک پروژه‌ی جدید بسازید و **Deploy from GitHub repo** را بزنید.
۳. مخزن Fork شده‌ی خود را انتخاب کنید و صبر کنید Build تمام شود.
۴. از **Settings › Networking** یک دامنه (**Generate Domain**) بسازید و پورت آن را روی **`3000`** بگذارید.
۵. پنل را باز کنید:

```text
https://your-app.up.railway.app/managepanel/
```

۶. با اطلاعات پیش‌فرض وارد شوید و **همین الان آن‌ها را عوض کنید**:

| | مقدار پیش‌فرض |
|---|---|
| نام کاربری | `admin` |
| رمز عبور | `admin` |

> 🚨 **پنل با رمز پیش‌فرض عمومی است.** هر کسی که آدرس را بداند می‌تواند وارد شود. قبل از ساختن هر کانفیگ، نام کاربری و رمز را در **Panel Settings** تغییر دهید.

```mermaid
flowchart LR
    U[👤 کاربر] -->|443| R[🚂 دامنه Railway]
    R --> N[🛡️ Nginx :3000]
    N -->|/managepanel/| P[🧩 پنل 3X-UI]
    N -->|/sub/| S[📑 اشتراک :2096]
    N -->|/in1 تا /in50| I[🔀 Inboundها :8001-8050]
    U -->|TCP Proxy| T[🔌 Railway TCP Proxy]
    T --> X[🧿 Reality / xHTTP / gRPC :8080]
```

---

## 🛠️ نقشه‌ی مسیرها

| مسیر / پورت | مقصد داخلی | کاربرد |
|---|---|---|
| `/managepanel/` | `127.0.0.1:3000` | داشبورد مدیریت 3X-UI |
| `/sub/` | `127.0.0.1:2096` | دریافت لینک اشتراک کلاینت‌ها |
| `/in1` تا `/in50` | `127.0.0.1:8001` تا `8050` | inboundهای WS / HTTPUpgrade از طریق Nginx |
| **پورت 8080** | `127.0.0.1:8080` | inbound مستقیم از طریق Railway TCP Proxy |

---

## 🔒 راهنمای ساخت Inbound

### 1️⃣ مسیرهای `/in1` تا `/in50` (WS / HTTPUpgrade)

برای ۵۰ inbound که پشت Nginx هستند (پورت‌های داخلی `8001` تا `8050`):

- **انتقال (Transport):** `WebSocket` یا `HTTPUpgrade`
- **امنیت در پنل:** حتماً **`none`** (TLS را لایه‌ی Railway/CDN انجام می‌دهد)
- **مسیر (Path):** `/in1` برای پورت 8001، `/in2` برای 8002 و به همین ترتیب
- **تنظیم Host** (دکمه‌ی **Add Host** در پنل):
  - **Address / Host:** دامنه‌ی Railway، مثلاً `your-app.up.railway.app`
  - **Port:** `443`
  - **Security / TLS:** روشن
  - **SNI:** همان دامنه‌ی Railway
### 2️⃣ پورت `8080` (اتصال مستقیم با TCP Proxy)
---
پورت `8080` برای پروتکل‌های لایه‌ی انتقال رزرو شده است.
---
**مرحله‌ی ۱: فعال‌سازی TCP Proxy در Railway**

1. در پروژه‌ی Railway به **Settings › Networking** بروید.
2. **Add TCP Proxy** را بزنید.
3. پورت داخلی را **`8080`** بگذارید.
4. دامنه‌ی TCP Proxy (مثل `domain.proxy.rlwy.net`) و پورت اختصاص‌یافته (مثل `12345`) را کپی کنید.
---
**مرحله‌ی ۲: تنظیم Host در پنل**

1. در پنل، inbound پورت `8080` را ویرایش کنید و **Add Host** را بزنید.
2. **Address / Host:** دامنه‌ی TCP Proxy
3. **Port:** پورتی که TCP Proxy داده است

**حالت‌های قابل استفاده روی پورت 8080**
---
| حالت | تنظیمات |
|---|---|
| 🔴 **TCP Reality** | Transport: `TCP` · Security: `Reality` · SNI: یک دامنه‌ی معتبر مثل `yahoo.com` یا `cloudflare.com` |
| 🟢 **xHTTP Reality** | Transport: `xHTTP` · Path: `/` · Security: `Reality` |
| 🔵 **Trojan gRPC Reality** ⚡ | Protocol: `Trojan` · Transport: `gRPC` · gRPC Mode: `Multi` · Service Name: `/` · Security: `Reality` |

---

## 🧬 نمونه‌ی لینک و تنظیم کلاینت

<details>
<summary><b>VLESS روی WebSocket (پشت Nginx)</b></summary>

<br/>

```text
vless://[UUID]@[PUBLIC_DOMAIN]:443?type=ws&security=tls&host=[PUBLIC_DOMAIN]&path=%2Fin1&sni=[PUBLIC_DOMAIN]#WS_Inbound_Sample
```

معادل `streamSettings` در هسته‌ی کلاینت:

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
<summary><b>Trojan gRPC Reality (از طریق TCP Proxy)</b></summary>

<br/>

```text
trojan://[PASSWORD]@[TCP_PROXY_DOMAIN]:[TCP_PROXY_PORT]?type=grpc&mode=multi&serviceName=%2F&security=reality&pbk=[PUBLIC_KEY]&fp=chrome&sni=[SNI_DOMAIN]#Trojan_gRPC_Sample
```

</details>

---

## 📁 ساختار پروژه

```text
3X-Ui-on-railway/
├── Dockerfile            # ایمیج Docker شامل Nginx و 3X-UI
├── nginx.conf.template   # قالب تنظیمات Nginx (مسیرها و Real IP)
├── start.sh              # اسکریپت اجرا: تنظیم پنل، ساخت nginx.conf و راه‌اندازی
└── README.md
```

<details>
<summary><b>⚙️ <code>start.sh</code> چه می‌کند</b></summary>

<br/>

1. پورت **`3000`** را برای ورودی Railway تنظیم می‌کند (پنل و همه‌ی مسیرها از همین پورت در دسترس‌اند)
2. مسیر پنل را روی `/managepanel/` تنظیم می‌کند
3. از `nginx.conf.template` فایل `nginx.conf` را می‌سازد
4. 3X-UI را در پس‌زمینه اجرا می‌کند و بعد Nginx را روشن می‌کند

</details>

---

## 🛡 امنیت و نکات مهم

- 🔑 **رمز پیش‌فرض `admin/admin` را فوراً عوض کنید.** مسیر پنل را هم می‌توانید از `/managepanel/` به چیز دیگری تغییر دهید.
- 💾 **داده‌ها را ماندگار کنید.** اگر Railway Volume وصل نکنید، ممکن است تنظیمات و کلاینت‌ها بعد از هر Deploy از بین بروند. یک Volume به مسیر دیتابیس پنل (معمولاً `/etc/x-ui`) وصل کنید و از پنل بکاپ بگیرید.
- 💸 **مصرف و هزینه‌ی Railway را زیر نظر داشته باشید.** ترافیک پروکسی روی حساب شما حساب می‌شود.
- 📜 **شرایط استفاده‌ی Railway** را خودتان بررسی کنید. مسئولیت استفاده از سرویس با شماست.
- 🔄 **به‌روزرسانی:** برای نسخه‌ی جدید 3X-UI، ایمیج را دوباره Build کنید.

---

## ⚠️ محدودیت‌ها

- Railway فقط پورت 80/443 را برای سرویس وب عمومی می‌کند؛ هر چیز دیگر باید از **TCP Proxy** رد شود.
- هر TCP Proxy دامنه و پورت تصادفی خودش را دارد؛ اگر آن را حذف و دوباره بسازید باید Host را در پنل به‌روز کنید.
- قابلیت Real IP فقط وقتی کار می‌کند که از دامنه‌ی شخصی پشت CDN استفاده کنید، نه دامنه‌ی `up.railway.app`.

---

## 🔗 **لینک‌های مفید**

| منبع | آدرس |
|---|---|
| مخزن این پروژه | [AyhanMansur/3X-Ui-on-railway](https://github.com/AyhanMansur/3X-Ui-on-railway) |
| پنل اصلی 3X-UI | [MHSanaei/3x-ui](https://github.com/MHSanaei/3x-ui) |
| پلتفرم Railway | [railway.app](https://railway.app/) |
| کانال تلگرام | [@ayhandeveloper](https://t.me/ayhandeveloper) |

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

## 🤝 **مشارکت!**

* یک **Issue** باز کنید
* یک **Pull Request** بفرستید
* یا یک **Star** ⭐ بدهید تا دیگران هم پیدا کنند!

---

## 📜 **مجوز**

این پروژه تحت مجوز **MIT** منتشر شده است: آزاد برای استفاده، تغییر و توزیع.

---

<p align="center">
  <b>ساخته‌شده با ❤️ توسط Ayhan Mansur</b><br/>
  <sub>بدون VPS؛ فقط یک کانتینر و کمی خلاقیت ✨</sub>
</p>
