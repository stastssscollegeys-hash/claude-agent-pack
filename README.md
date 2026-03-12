# Claude Agent Pack

**Claude Code をプロ級の開発環境に変える拡張パック**

> インストールするだけで、要件定義・設計・コードレビュー・セキュリティ監査・リサーチまで、プロのエンジニアチームと同等の開発体験が手に入ります。

---

## 特徴

| カテゴリ | 数 | できること |
|---------|----|----|
| スキル | 20+ | 要件定義、設計書作成、リサーチ、画像分析 |
| エージェント | 30+ | コードレビュー、バグ修正、セキュリティ監査、アーキテクチャ設計 |
| フック | 10+ | 危険コマンド防止、コンテキスト最適化、品質管理 |

**プログラミング経験がなくても使えます。** 日本語で話しかけるだけでOKです。

---

## インストール（5分）

### Mac

```bash
cd ~
git clone https://github.com/YOUR_USERNAME/claude-agent-pack.git
cd claude-agent-pack
./scripts/install.sh
```

### Windows（PowerShell）

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
cd $HOME
git clone https://github.com/YOUR_USERNAME/claude-agent-pack.git
cd claude-agent-pack
.\scripts\install.ps1
```

**完了の目安**: `Skills available: 20+` と `Agents available: 30+` が表示されれば成功

---

## アップデート

```bash
cd ~/claude-agent-pack && git pull origin main && ./scripts/update.sh
```

---

## 使い方

インストール後は **日本語で話しかけるだけ** で全機能が使えます：

```
要件定義を作って
設計書を書いて
このコードをレビューして
セキュリティチェックして
〇〇について調査して
```

### 主要スキル

| スキル | コマンド | 説明 |
|--------|---------|------|
| **sdd-full** | `/sdd-full` | 要件定義→設計→タスク分解を一括生成 |
| **sdd-req100** | `/sdd-req100` | 100点満点の要件定義書（EARS準拠） |
| **sdd-design** | `/sdd-design` | アーキテクチャ設計書 |
| **sdd-tasks** | `/sdd-tasks` | 実装タスク分解 |
| **mega-research** | `/mega-research` | 統合リサーチ（複数API） |
| **world-research** | `/world-research` | 133ソース総合リサーチ |
| **url-all** | `/url-all` | URL完全分析 |
| **dual-ai-review** | `/dual-ai-review` | AI二重レビュー |
| **diagram** | `/diagram` | 図表・ダイアグラム作成 |

### 主要エージェント

| エージェント | 役割 |
|-------------|------|
| **coordinator** | タスクを分析し、最適なエージェントに自動振り分け |
| **code-reviewer** | コードレビュー（セキュリティ・品質・パフォーマンス） |
| **bug-fixer** | バグの原因特定と修正 |
| **system-architect** | システム設計・アーキテクチャ |
| **frontend-developer** | フロントエンド開発 |
| **backend-developer** | バックエンド開発 |
| **security-auditor** | セキュリティ監査 |
| **test-generator** | テストコード自動生成 |

---

## 動作確認

```bash
npm run diagnose
```

90点以上で全機能正常動作。

---

## 含まれるもの

### スキル（要件定義・設計・リサーチ）

- **SDD シリーズ**: 要件定義、設計書、ADR、タスク分解、SLO定義、脅威分析、ガードレール、Runbook
- **リサーチ**: mega-research, world-research, research, deep-research
- **分析**: URL分析、画像分析、AI二重レビュー
- **作成**: 図表、ドキュメント変換

### エージェント（開発チーム）

- **設計**: system-architect, api-designer, database-designer
- **開発**: frontend-developer, backend-developer, feature-builder
- **品質**: code-reviewer, test-generator, qa-validator
- **セキュリティ**: security-auditor, security-scanner
- **運用**: devops-engineer, incident-responder, environment-doctor

### フック（安全装置）

- 危険コマンド防止（`rm -rf /` 等をブロック）
- コンテキスト監視・最適化
- 入力サニタイズ
- 大出力防止

---

## よくある質問

| 状況 | 解決方法 |
|------|---------|
| `command not found: claude` | まずClaude Code CLIをインストール: https://claude.ai/code |
| スキルが使えない | `npm run diagnose` で状態を確認 |
| ビルドエラー | `npm run setup` を再実行 |

---

## ライセンス

MIT License
