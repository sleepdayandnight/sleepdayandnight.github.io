---
title: "盗卡链路推演：从讲座现场到盗刷（红队视角）"
date: 2026-11-06 21:00:00
categories:
  - 电子数据取证
tags:
  - 电子数据取证
  - 取证
  - 红队
  - 无线安全
  - 树莓派
  - 资金链
---
> 目的：站在攻击者视角把链路走一遍，才知道痕迹会落在哪里。  
> 边界：以下是根据公开案情、常见无线攻击方式和往届题型做的**分析推演**，不是官方认定的作案手法。赛中必须用检材证明或排除。

<!-- more -->

---

## 0. 一句话链路

**准备树莓派 → 在现场架设伪造热点 → 受害人手机接入 → DHCP/DNS/流量被控制 → 钓鱼页面或明文截获 → 拿到卡号/有效期/CVV/姓名/验证码 → 盗刷或买币变现。**

对应取证链：

**树莓派配置/日志 ↔ 受害人手机 WiFi/浏览记录 ↔ pcap/代理日志/钓鱼站点日志 ↔ 银行/短信通知 ↔ 资金/钱包记录。**

---

## 1. 攻击者到底需要哪些信用卡信息？

【推断】网络盗刷通常不需要实体卡和取款密码，常见要素：

| 要素 | 作用 | 取证意义 |
|---|---|---|
| 卡号（PAN） | 核心凭证 | 可能出现在钓鱼表单、pcap、日志、截图、短信 |
| 有效期 | 验证卡片有效 | 与卡号一起提交 |
| CVV/CVV2 | 网络交易安全码 | 钓鱼表单/pcap 的关键字段 |
| 持卡人姓名 | 部分网站验证 | 可能与受害人身份对应 |
| 账单地址/邮编 | 部分网站风控 | 可能来自受害人资料 |
| 手机动态验证码 | 高风险交易二次验证 | 可能被钓鱼页面诱导输入，或被中间人转发 |
| 完整磁道/ATM PIN | 线下复制卡才需要 | 本题大概率不涉及，不要默认 |

> 取证提醒：**不要只搜“信用卡”三个字**。卡号可能是 16 位数字、带空格/短横线、分段存储、图片、二维码、聊天消息；CVV 可能单独出现。

---

## 2. 阶段一：准备设备（树莓派变成“伪热点”）

> 这里的“伪热点”是 Wi-Fi 假 AP，不是蜂窝网里的 IMSI Catcher/伪基站。

### 2.1 硬件与系统

【推断】树莓派是一台信用卡大小的 ARM 微型电脑，常见系统为 Raspberry Pi OS / Kali Linux。攻击者可能：

- 刷入 Kali/Raspbian；
- 外接无线网卡（支持 AP 模式）；
- 配置 hostapd（发射热点）、dnsmasq（DHCP+DNS）、iptables（转发/NAT）、mitmproxy/bettercap/tcpdump（截获）；
- 搭建本地 Web 服务（nginx/apache/python http.server）做钓鱼页；
- 用充电宝供电，放在包里/桌下，隐蔽部署。

### 2.2 可能留下的痕迹

| 痕迹 | 路径/对象 | 能证明什么 |
|---|---|---|
| 系统版本/架构 | `/etc/os-release`、`/proc/cpuinfo`、`uname -a` | 设备是什么、ARM/x86 |
| 安装记录 | `/var/lib/dpkg/status`、`/var/log/apt/history.log` | 装过 hostapd/dnsmasq/mitmproxy/bettercap 等 |
| 热点配置 | `/etc/hostapd/hostapd.conf`、`/etc/default/hostapd` | SSID、密码、信道、网卡 |
| DHCP/DNS 配置 | `/etc/dnsmasq.conf`、`/etc/dnsmasq.d/*` | 分配网段、网关、DNS、劫持域名 |
| 转发规则 | `/etc/iptables/rules.v4`、`/etc/nftables.conf`、`iptables-save` 输出 | NAT/端口重定向 |
| 启动服务 | `/etc/systemd/system/*.service`、`systemctl status` | 是否开机自启 |
| 命令历史 | `/root/.bash_history`、`/home/<user>/.bash_history` | 攻击者敲过什么 |
| 定时任务 | `/etc/crontab`、`/var/spool/cron/crontabs/*` | 定时抓包/清理 |
| SSH 后门 | `/root/.ssh/authorized_keys`、`/home/<user>/.ssh/` | 远程控制 |
| 抓包文件 | `*.pcap`、`*.pcapng`、`*.cap`、`*.flow` | 实际截获的流量 |
| 代理日志 | `~/.mitmproxy/flows`、bettercap 日志 | 请求/响应、表单 |
| Web 站点 | `/var/www/html`、`/srv`、`/opt` | 钓鱼页面、接收脚本 |
| 数据落地 | `*.txt`、`*.csv`、`*.db`、`*.sqlite`、`*.log` | 被截获的卡号/CVV |

### 2.3 hostapd 配置长什么样（示意）

```ini
interface=wlan0
driver=nl80211
ssid=Conference_Free_WiFi
hw_mode=g
channel=6
wmm_enabled=1
auth_algs=1
wpa=2
wpa_passphrase=12345678
wpa_key_mgmt=WPA-PSK
rsn_pairwise=CCMP
```

> 开放热点可省略 `wpa*` 行；有密码则保留。考试不一定给完整配置，也可能只给 `ssid=`、`channel=`、`interface=`。看到 `hostapd` 就要想到“这台设备在发热点”。

### 2.4 dnsmasq 配置长什么样（示意）

```ini
interface=wlan0
dhcp-range=192.168.50.10,192.168.50.100,12h
dhcp-option=3,192.168.50.1
dhcp-option=6,192.168.50.1
address=/example-bank.com/192.168.50.1
log-queries
log-dhcp
```

**关键点：**
- `dhcp-range` → 受害人拿到哪个网段。
- `dhcp-option=3` → 网关；`dhcp-option=6` → DNS。
- `address=/域名/IP` → DNS 劫持到本地/钓鱼站。
- `log-queries` / `log-dhcp` → 查询和租约日志。

### 2.5 转发与劫持（示意）

```bash
sysctl -w net.ipv4.ip_forward=1
iptables -t nat -A POSTROUTING -o eth0 -j MASQUERADE
iptables -t nat -A PREROUTING -i wlan0 -p tcp --dport 80 -j REDIRECT --to-port 8080
```

> 也可能用 nftables、firewalld、ufw、create_ap、bettercap 的 `wifi.ap` 等。不要只认 iptables。

---

## 3. 阶段二：现场部署（伪造热点）

### 3.1 攻击者会怎么选 SSID？

【推断】常见做法：
- 与现场官方 WiFi 极相似：`Conference_Free_WiFi`、`AGC_Free_WiFi`、`Company_Guest`；
- 与投资/讲座主题相关：`TCoin_Investor`、`创力投资讲座`；
- 无密码或弱密码，降低连接门槛；
- 可能用 captive portal（强制门户）诱导“登录/验证”。

### 3.2 受害人手机为什么会自动连？

- 手机保存过同名/同配置的开放网络；
- 攻击者伪造的 SSID 与曾被保存的 SSID 相同；
- 用户主动寻找免费 WiFi；
- 现场信号强、官方 WiFi 拥挤/不可用。

### 3.3 现场痕迹

| 设备 | 痕迹 | 说明 |
|---|---|---|
| 树莓派 | `hostapd.conf`、`hostapd` 日志、接口状态 | 热点名、启动时间 |
| 树莓派 | `dnsmasq.leases`、`journalctl`、`syslog` | 哪个 MAC、何时接入、分到什么 IP |
| 树莓派 | `iw`/`iwconfig`/NetworkManager 日志 | 网卡模式、信道 |
| 受害人手机 | 已知网络、WiFi 配置、连接日志 | SSID/BSSID/时间（不一定全有） |
| pcap | Beacon/Probe/Association/EAPOL/DHCP | 无线接入过程 |
| COM-01/CL-01 | 浏览器、聊天、下载、脚本 | 谁准备/指示/测试 |

> **APN ≠ SSID**：2025 个人赛就考过 CMHK 被误当 WiFi SSID。蜂窝 APN 不是无线网络名。

---

## 4. 阶段三：受害人接入后发生了什么

### 4.1 正常流程

1. 手机扫描/选择 SSID；
2. 认证/关联（开放网络无密码，或 WPA2 握手）；
3. 手机发 DHCP Discover；
4. 树莓派 dnsmasq 分配 IP、网关、DNS；
5. 手机把树莓派当网关，所有流量经过树莓派；
6. 树莓派转发到真实网络（NAT），或劫持到本地。

### 4.2 取证关键字段

| 字段 | 在哪 | 用途 |
|---|---|---|
| SSID | hostapd.conf、手机 WiFi 配置、pcap Beacon | 热点名称 |
| BSSID | 手机连接记录、pcap、树莓派网卡 MAC | AP 的无线接口地址 |
| 客户端 MAC | dnsmasq.leases、hostapd 日志、pcap | 受害人设备 |
| 分配 IP | dnsmasq.leases、DHCP 包 | 关联后续 HTTP |
| 租约时间 | dnsmasq.leases、journal | 接入时间窗 |
| 主机名 | DHCP Option 12、dnsmasq 日志 | 设备名 |
| 信道 | hostapd.conf、pcap | 现场信号 |

> 手机可能使用**随机 MAC**；BSSID 也可能有多个虚拟接口。不要只凭一个 MAC 定人，要结合时间、SSID、IP、主机名、浏览器/应用记录。

---

## 5. 阶段四：导流与截获（MITM）

### 5.1 六种常见手法

| 手法 | 原理 | 痕迹 | 局限 |
|---|---|---|---|
| 伪造热点（Evil Twin） | 受害人连到假 AP | hostapd、leases、pcap | 需要受害人连接 |
| DNS 劫持 | 把域名解析到攻击者 IP | dnsmasq.conf、`address=/.../`、DNS 日志 | 只影响走该 DNS 的查询 |
| ARP 欺骗 | 局域网内冒充网关 | ARP 包、ettercap/bettercap 日志 | 现代交换网络/加密下效果有限 |
| SSL Strip/降级 | 把 HTTPS 降成 HTTP | bettercap/sslstrip 日志、HTTP 请求 | HSTS/证书警告会暴露 |
| 钓鱼页面/强制门户 | 诱导输入卡信息 | Web 日志、POST 表单、数据库 | 需要用户输入 |
| 恶意 App/描述文件 | 诱导安装后窃取 | APK/描述文件、安装记录 | 本题不一定有 |

### 5.2 HTTPS 的现实限制

- 如果受害人访问的是 HTTPS，且攻击者没有伪造证书/未安装信任证书，**通常看不到正文**。
- 取证题如果给的是 pcap，先看有没有 TLS；不要假设一定能看到卡号。
- 如果出现 `http://` 表单、captive portal、本地钓鱼页，才更可能有明文 POST。
- `SSLKEYLOGFILE`、服务器私钥、内存中的会话密钥可能解密 TLS，但不是默认就有。

### 5.3 截获工具与痕迹

| 工具 | 典型输出 | 取证位置 |
|---|---|---|
| `tcpdump` | `.pcap` | 当前目录、`/tmp`、`/home/*`、`/root` |
| `tshark` | `.pcapng`/文本 | 同上 |
| `bettercap` | 日志、pcap、JSON | 当前目录、`~/.bettercap` |
| `mitmproxy` | `flows` 文件 | `~/.mitmproxy/flows` |
| `ettercap` | 日志、pcap | 当前目录、`/var/log` |
| `dsniff` | 文本密码 | 当前目录、`/tmp` |
| 自写脚本 | `data.txt`、`card.csv`、SQLite | `/var/www`、`/opt`、`/tmp` |

---

## 6. 阶段五：拿到信用卡（两种主路径）

### 路径 A：钓鱼页面

1. DNS 劫持/门户把受害人带到本地假页面；
2. 页面伪装成银行/交易所/投资平台；
3. 受害人输入卡号、有效期、CVV、姓名、验证码；
4. 表单 POST 到树莓派上的 Web 服务；
5. 数据写入文件/数据库/邮件/Telegram。

**痕迹：**
- Web 根目录 `index.html`、`login.php`、`post.php`；
- `access.log` 中的 POST；
- 接收脚本、`data.txt`、`cards.db`；
- 页面源码中的表单字段名；
- 浏览器历史中的域名/URL；
- 手机截图/备忘录（旁证）。

### 路径 B：明文截获

1. 受害人访问 HTTP 站点或 SSL Strip 后的 HTTP；
2. 卡号/CVV 在 POST 正文/URL/表单；
3. tcpdump/bettercap 保存 pcap；
4. 攻击者事后用 Wireshark/脚本提取。

**痕迹：**
- pcap 中的 `POST`、`application/x-www-form-urlencoded`、JSON；
- `Follow HTTP Stream` 可见表单；
- 导出对象、文件；
- 攻击者脚本/日志。

### 路径 C：其他可能

- 受害人手机被诱导安装恶意 App/描述文件；
- 受害人把卡截图发给“客服”；
- 卡信息从其他渠道泄露（不是本次 WiFi）；
- 钓鱼邮件/短信与现场 WiFi 结合。

> 考试中要**并列检验**，不要只因为“连了 WiFi”就认定路径 A/B。

---

## 7. 阶段六：变现（与团体赛资金线衔接）

【推断】盗卡后常见变现：
- 在境外网站/礼品卡/虚拟货币交易所消费；
- 通过“卡农”、跑分、OTC 商户；
- 买入 USDT/BTC/平台币，再混币/分层转移；
- 与 TCapitalOTC、DOC-01、钱包地址对应。

**取证衔接：**
- 受害人短信/银行通知 → 交易时间、金额、商户、卡尾号；
- 攻击者设备 → 浏览器历史、交易所账号、钱包地址、聊天；
- DOC-01 → 资金流水、地址、订单；
- COM-02 → 平台数据库、订单、用户、提现；
- 链上 → tx hash、地址、合约、混币。

---

## 7A. 示例时间线（相对时间，不是本案事实）

> 只用来说明“先后关系”和“每一步该找什么”，具体日期必须从检材取。

| 相对时间 | 事件 | 证据 |
|---|---|---|
| T-7d | 刷系统、装 hostapd/dnsmasq/mitmproxy | dpkg/apt、bash history |
| T-1d | 配置 SSID、钓鱼页、测试 | hostapd.conf、Web 根、浏览器 |
| T0 09:00 | 现场开机、启动热点 | hostapd 日志、journal、接口 |
| T0 09:15 | 受害人 1 接入、DHCP | dnsmasq.leases、手机 WiFi |
| T0 09:18 | DNS 查询/跳转钓鱼页 | dnsmasq 日志、pcap、浏览器 |
| T0 09:20 | 提交卡号/CVV | POST、access.log、pcap |
| T0 09:21 | 数据落地/外发 | data.txt、DB、邮件/Telegram |
| T0+1d | 盗刷 | 银行/短信/交易所 |
| T0+3d | 警方调查/检取 | 文书、设备、聊天 |

**用法：** 先给每个事件找“最早/最晚/唯一”来源，再把手机、树莓派、pcap、银行的时间对齐；对不上就找时区/时钟误差。

---

## 8. 全链路痕迹地图

| 阶段 | 树莓派 | 受害人手机 | 网络/流量 | 服务器/电脑 | 资金 |
|---|---|---|---|---|---|
| 准备 | OS、dpkg、bash history、hostapd.conf | — | — | COM-01/CL-01 下载/聊天 | — |
| 部署 | hostapd 启动、接口、日志 | — | Beacon/Probe | 现场照片/聊天 | — |
| 接入 | dnsmasq.leases、DHCP 日志 | WiFi 配置、连接记录 | DHCP/Association/EAPOL | — | — |
| 导流 | dnsmasq.conf、iptables、portal | 浏览器历史、DNS 缓存 | DNS/HTTP/TLS | 钓鱼站源码 | — |
| 取卡 | pcap、flows、Web 日志、data.txt | 表单输入、截图、短信 | POST/表单 | 接收脚本/数据库 | — |
| 变现 | 浏览器/钱包/聊天 | 银行通知、短信 | 交易所流量 | DOC-01/COM-02 | tx/地址 |

---

## 9. 证据链闭环与反证

### 9.1 闭环的最低条件

要证明“受害人因该树莓派热点泄露卡信息”，至少需要：

1. **设备**：树莓派确实配置并运行了伪造热点（hostapd.conf + 日志/服务）。
2. **接入**：受害人手机确实连过该 SSID/BSSID（手机记录 + 树莓派租约/日志 + 时间吻合）。
3. **交互**：受害人在该时间窗访问了钓鱼页/提交了表单，或流量中有卡数据（pcap/Web 日志/浏览器历史）。
4. **泄露**：采集到的数据包含卡号/CVV 等，且能与受害人对应。
5. **盗用**：银行/短信/交易所记录显示该卡在之后被盗刷。
6. **归属**：树莓派/账号/操作能归到某人（设备持有人、聊天指令、登录记录）。

### 9.2 常见反证

- 树莓派没有 hostapd/dnsmasq/leases；
- 手机从未连接该 SSID；
- 手机连接时间与盗刷时间不符；
- 卡在讲座前就被盗用；
- 流量全是 TLS，且没有钓鱼页/证书；
- 采集文件里没有该受害人的卡；
- 树莓派只是被存放，没有开机/运行记录；
- 设备是别人的/被远程控制。

> 取证结论要写“支持到什么程度”，不要写“证明一切”。

---

## 10. 出题人可能怎么问

| 阶段 | 可能问题 | 先查 |
|---|---|---|
| 设备 | 树莓派是什么系统/架构？ | `/etc/os-release`、`/proc/cpuinfo` |
| 热点 | 伪造 SSID 是什么？ | hostapd.conf、pcap Beacon |
| 接入 | 受害人何时连上？分配什么 IP？ | dnsmasq.leases、DHCP、手机记录 |
| 劫持 | 哪个域名被劫持到哪个 IP？ | dnsmasq.conf、DNS 日志、pcap |
| 取卡 | 卡号/CVV 在哪个文件/请求？ | pcap、Web 日志、data.txt |
| 关联 | 手机 BSSID 与树莓派 MAC 是否一致？ | 手机 WiFi 配置、pcap、网卡信息 |
| 归属 | 谁配置/操作了树莓派？ | bash history、SSH、聊天、文件所有者 |
| 变现 | 卡信息最终去了哪？ | 浏览器、钱包、DOC-01、链上 |

---

## 11. 关键提醒

1. **先证明接入，再证明截获，再证明盗用**；顺序不能反。
2. **手机没有木马很正常**；MITM 不需要在手机驻留。
3. **HTTPS 不是随便能看**；题目给明文才有明文，给 TLS 就只看元数据。
4. **APN、SSID、BSSID、客户端 MAC 是四个不同概念**。
5. **树莓派是 ARM**；不要默认用 x86 虚拟机直接启动。
6. **所有推演都要在检材中找支持与反证**；不要把“可能”写成“已证明”。

---
