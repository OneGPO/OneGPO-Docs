# 部署形态与可观测性

> Lite / 标准版差异与运行监控

**应用内入口**：系统设置 →`system`

## Lite 与标准版

- Lite：单应用零依赖部署，首次启动自动创建引导账号，内置 Simple 解析引擎，默认仅本机可访问。
- Lite 桌面端：Windows 10/11 x64 压缩包，离线运行（本地 SQLite + 向量引擎，模型配置随包内置），解压即用无需服务器；把 OneGPO-windows-amd64.zip 放到部署的 /downloads/ 下，侧栏就会出现下载入口。
- 标准版：多空间协作、完整解析引擎矩阵，典型形态为 Docker Compose 多服务部署。
- 数据归属：Lite 完全本地；标准版私有化部署同样可控，取决于部署方式。

## 可观测性

- Langfuse 提供 Agent 运行、Token 用量与流水线追踪，可结合 traceparent 跨服务关联。
- 「任务队列」面板展示各阶段 Worker 池状态、并发治理与失败任务，可排查与重试。
- 「版本信息」查看版本、组件与运行环境，并支持自动检查更新。

---

## 详细操作：在浏览器下载 Lite 桌面端

1. 把 `OneGPO-windows-amd64.zip` 放到部署的 `/downloads/` 目录（容器内的 `/usr/share/nginx/html/downloads/`）。
2. 刷新页面，侧栏公告下方出现「OneGPO Lite 桌面端（离线测试版）」卡片，点「下载压缩包」。
3. 解压后在 Windows 10/11 x64 上直接运行：本地 SQLite + 向量引擎，模型配置随包内置，无需服务器即可离线使用。
4. Lite 本地模式运行时不会显示该卡片。

## 详细操作：排查运行问题

1. 「系统设置 → 任务队列」查看各阶段 Worker 池、并发治理与失败任务，可在此重试。
2. Langfuse（默认 http://localhost:3000）查看 Agent 运行、Token 用量与流水线追踪，支持 traceparent 跨服务关联。
3. 「系统设置 → 版本信息」查看版本、组件与运行环境，并可检查更新。

---

> 本页正文由应用内「使用手册」同步生成（`fe-master/src/views/help/helpContent.ts`），与产品内帮助中心保持一致。
