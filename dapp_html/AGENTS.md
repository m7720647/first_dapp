# AGENTS.md

## 项目目标

本仓库是一个 dapp 的 Next.js 前端 MVP。当前阶段不使用后端服务。前端代码应保持清晰结构，方便后续通过 wagmi 和 viem 对接智能合约的读取与写入。

## Next.js 版本规则

<!-- BEGIN:nextjs-agent-rules -->
# 这不是你熟悉的 Next.js

这个版本存在破坏性变更。API、约定和文件结构都可能不同于训练数据中的 Next.js。在编写任何 Next.js 代码之前，必须先阅读 `node_modules/next/dist/docs/` 中相关指南，并遵守弃用提示。
<!-- END:nextjs-agent-rules -->

当前框架版本：

- Next.js `16.2.6`
- React `19.2.4`
- Tailwind CSS `4`
- wagmi `2`
- viem `2`
- RainbowKit `2`

## 包管理器与命令

使用 npm。本项目已有 `package-lock.json`；不要引入 pnpm、yarn 或 bun 的锁文件。

常用命令：

- `npm run dev`
- `npm run lint`
- `npm run build`
- `npm install <package>`

在认为代码改动完成之前，必须运行：

- `npm run lint`
- `npm run build`

## App Router 与客户端边界

使用 `app/` 目录下的 App Router。

默认情况下，`layout.tsx` 和 `page.tsx` 是 Server Component。只有在文件需要浏览器 API、React state/effects、wagmi hooks、RainbowKit UI、表单交互或 Zustand 客户端状态时，才添加 `"use client"`。

Provider 规则：

- 全局客户端 Provider 放在 `app/providers.tsx`。
- `app/layout.tsx` 保持为 Server Component，只负责导入并渲染 `<Providers>{children}</Providers>`。
- 不要在 Server Component 中调用 RainbowKit 的客户端函数。
- 不要在 Server Component 中导入 `lib/wagmi.ts`，因为它会调用 RainbowKit 的 `getDefaultConfig()`。
- 如果 Server Component 需要链元数据，从 `lib/chains.ts` 导入。

## Web3 结构

当前 web3 相关文件：

- `lib/chains.ts`：服务端安全的支持链列表。
- `lib/wagmi.ts`：客户端 wagmi/RainbowKit 配置。
- `app/providers.tsx`：`WagmiProvider`、`QueryClientProvider` 和 `RainbowKitProvider`。

默认支持链：

- Sepolia
- Hardhat 本地网络，地址为 `http://127.0.0.1:8545`

后续合约接入规则：

- 可复用的合约地址、ABI 和类型化 helper 放在 `lib/` 下。
- UI 流程优先使用 wagmi 的 `useReadContract`、`useWriteContract`、`useWaitForTransactionReceipt` 和 `useSimulateContract`。
- 在实际发送交易之前，尽量先模拟写入。
- 合约地址按 `chain.id` 分组维护。
- 避免在 UI 组件中直接硬编码生产环境合约地址。
- 不要在前端代码中暴露私钥、部署者助记词或服务端专用 RPC 凭证。

## 环境变量

暴露给客户端的环境变量必须以 `NEXT_PUBLIC_` 开头。

预期的公开环境变量：

- `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID`

当前 wagmi 配置中有一个开发用的 fallback project ID，保证应用可以编译。但真实钱包测试应使用正式的 WalletConnect project ID。

## 前端风格

这是一个操作型 dapp UI，不是落地页。优先使用紧凑、易扫描、面向工作的界面：

- 使用紧凑面板、表格、表单，以及清晰的钱包/交易状态。
- 只在重复条目、模态框或确实需要框定的工具区域使用卡片。
- 避免装饰性 hero 区域和营销文案。
- 常见 UI 操作使用 `lucide-react` 图标。
- 圆角保持克制，通常使用 `rounded-md`。
- 确保移动端布局不会重叠；必要时表格内容使用横向滚动保持可用。

Tailwind CSS v4 通过 `app/globals.css` 和 `postcss.config.mjs` 配置。

## Next 配置

`next.config.ts` 将 `turbopack.root` 设置为项目目录。除非工作区布局发生变化，否则保留此配置，因为项目根目录上级可能存在另一个 lockfile。

## Git 与文件安全

- 不要回滚用户无关改动。
- 改动范围保持在 dapp 前端内。
- 不要编辑 `.next/` 中的生成构建产物。
- 不要提交 `node_modules/`、`.next/` 或本地日志。
- 除非用户明确要求，否则不要使用破坏性 git 命令。

## 当前 MVP 界面

当前首页提供：

- RainbowKit 钱包连接。
- 支持链展示。
- 占位市场统计。
- 占位资产表格。
- 钱包仓位面板。
- 合约接入检查清单。

等合约和 ABI 可用后，再逐步替换占位内容。
