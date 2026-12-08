# Mastra × Work IQ MCP

MastraからMicrosoft Work IQのローカルMCPサーバーに接続する最小のTypeScriptサンプル。AIモデルのAPIキーは不要です。

`npm run tools` → Mastraの`MCPClient` → 子プロセスの`workiq mcp`（標準入出力）→ `tools/list`

接続設定は [src/main.ts](src/main.ts) にあります。既存のMastra Agentで使うなら、同じクライアントで取得したツールをAgentの`tools`に渡します。ユーザーごとに認証が変わるサーバーでは、共有のログイン状態を使わず、ユーザーごとのクライアントと`listToolsets()`を検討してください。

## 1. まず認証なしで接続の流れを試す

Node.js 24以上、macOSまたはLinuxを想定しています。

```sh
npm ci
npm run check
npm test
```

`npm test`は偽のMCPサーバーに同じMastraクライアントをつなぎ、ツール一覧取得と`ping → pong`を試します。Microsoftへのサインインやテナントのデータは不要です。

## 2. MicrosoftのWork IQを試す

利用するMicrosoft 365テナントでWork IQの利用が許可されていることを確認してください。組織の管理者同意が必要になる場合があります。

```sh
# 初回のみ。利用条件を確認し、自分で同意する場合に実行
npm exec -- workiq accept-eula

# 利用するテナントの本人アカウントでサインイン
npm exec -- workiq auth login

npm run tools
```

成功するとWork IQのツール名だけを表示します。メールやSharePointの中身を読んだり、書き込んだりするツールは実行しません。ローカルというのはMCPプロセスの起動場所のことです。Microsoft 365のデータ利用にはMicrosoftへの接続と認証が必要です。

**確認済み:** macOSで型チェックとモックのツール往復が成功。公式CLIの起動は確認しましたが、この検証ではサインイン操作を行わず、ツール取得はタイムアウトしました。サインイン後のツール取得や、Microsoft 365データへのアクセスは未確認です。

- [Microsoft Work IQ CLI](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/work-iq/cli)
- [MastraのMCPクライアント](https://mastra.ai/docs/connections/mcp)
