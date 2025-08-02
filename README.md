# 農業チャットボット (モックアップ版)

LINE上で動作する農業支援チャットボットです。農家の方の日常業務をAIでサポートします。

## 機能一覧

### 1. 農業Q&Aチャット
- **機能**: 農業に関する質問に即座に回答
- **例**: 「◯◯の葉先が黄色いんやけど原因は？」
- **実装**: LLMによる質問応答（簡潔・箇条書き・専門家口調）

### 2. 画像キャプション＆初期診断
- **機能**: 送信された作物の写真を解析し、初期診断を提供
- **例**: 「葉裏に褐色斑点が見えます。疫病の初期症状かも。念のため防除剤◯◯を検討してね」
- **実装**: Messaging APIで画像取得 → LLMで解析

### 3. 天気×タスク提案メッセージ（定期送信）
- **機能**: 毎朝6時に天気予報と作業提案を自動送信
- **例**: 「今日は最高31℃・夕方に雨。午前中に防除を済ませ、水やりは控えめがおすすめです」
- **実装**: Cloud Scheduler + Weather API + LLM

### 4. 日誌まとめ＋明日のTODO自動生成（定期送信）
- **機能**: 夜10時に当日の作業まとめと翌日のタスクを自動送信
- **例**: 「今日の作業まとめ：散水・追肥(8-8-8) 実施。明日は草取り優先で。」
- **実装**: Google Sheets連携 + LLMによるまとめ生成

## 技術スタック

### 必要なサービス・API
- **LINE Messaging API**: チャットボットの基盤
- **LLM API**: 質問応答・画像解析・テキスト生成
- **Weather API**: 天気予報取得
- **Google Sheets API**: 作業ログの保存・取得
- **Cloud Scheduler**: 定期メッセージ送信

### 開発言語・フレームワーク
- **Node.js**: サーバーサイド実装
- **Express.js**: Webサーバーフレームワーク
- **Google Cloud Functions**: サーバーレス実行環境

## モックアップ版の方針

このモックアップ版では、以下の方針で開発工数を削減します：

1. **シンプルな構成**: 最小限のコード量で4つの主要機能を実装
2. **高性能LLM採用**: 精度を重視し、モックでは性能の高いLLMを使用
3. **データベースレス**: 初期版では外部DBを使わずシンプルに構築
4. **基本的なエラーハンドリング**: 必要最小限のエラー処理のみ実装

## セットアップ手順

1. **依存関係のインストール**
   ```bash
   npm install
   ```

2. **環境変数の設定**
   `.env`ファイルを作成し、以下を設定：
   ```
   LINE_CHANNEL_ACCESS_TOKEN=your_line_token
   LINE_CHANNEL_SECRET=your_line_secret
   OPENAI_API_KEY=your_openai_key
   WEATHER_API_KEY=your_weather_key
   GOOGLE_SHEETS_CREDENTIALS=your_sheets_credentials
   ```

3. **サーバー起動**
   ```bash
   npm start
   ```

## ディレクトリ構成

```
nougyo-chatbot/
├── src/
│   ├── handlers/
│   │   ├── messageHandler.js      # メッセージ処理
│   │   ├── imageHandler.js        # 画像解析処理
│   │   └── scheduledHandler.js    # 定期送信処理
│   ├── services/
│   │   ├── lineService.js         # LINE API操作
│   │   ├── llmService.js          # LLM API操作
│   │   ├── weatherService.js      # 天気API操作
│   │   └── sheetsService.js       # Google Sheets操作
│   └── utils/
│       └── prompts.js             # システムプロンプト定義
├── package.json
├── .env.example
└── README.md
```

## 注意事項

- このモックアップ版は概念実証用です
- 本格運用時は、精度向上のためのデータベース構築やより詳細なエラーハンドリングが必要です
- セキュリティ対策（認証・認可など）は本格版で実装予定です