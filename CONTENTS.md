# CONTENTS.md

サイトに載せる文章の一覧。表示データの正本は `src/data/portfolio.ts`（各セクションの説明文は `src/pages/index.astro`）で、食い違うときはそちらに合わせる。

## 載せないもの

会社名、現職の詳細、勤務地、連絡先、非公開リポジトリ、詳細な健康情報、Strava のルート・開始/終了地点・心拍。
（プライバシーポリシーの問い合わせ窓口は例外）

## トップページ

### 1. ファーストビュー

- 名前: Tatsuya Kakamu
- キャッチコピー: 作る。学ぶ。撮る。続ける。
- 説明: アプリを作り、産業用サイバーセキュリティを学び、写真を撮り、日々トレーニングを続けています。
- ナビ: アプリ・Web制作 / 産業用サイバーセキュリティ / 写真 / トレーニング / 自分について
- ボタン: 動きを止める / 動きを再生

### 2. Apps & Websites

- 説明: 効率的で美しいアプリと Web サイトを制作しています。
- 掲載する作品（名前・説明・技術・リンク・画像は `projects`）
  1. MLX Audio Transcriptor
  2. Photographer Demo Site
  3. ならべて分割
  4. Conductor Studio for iOS
- リンク: すべてのプロジェクトを見る（GitHub）

### 3. Security / Certification

- 説明: 産業用サイバーセキュリティの基礎を体系的に学び、資格を取得しています。
- 資格: Certified Persons Industrial Cybersecurity Foundation (Level 1) / TÜV SÜD / According to IEC 62443
- 取得者・発行日・ID・検証ページへのリンクは `certification`
- IEC 62443 とは？: 産業用オートメーションと制御システムのセキュリティに関する国際規格群です。本資格は、その基礎知識を体系的に学習した証明として扱います。
- 主な領域: 産業制御システムのリスク評価、セキュア設計、脅威モデリング、組織的な対策への理解を深めています。
- 「専門家」「コンサルタント」など、実態以上の表現は使わない

### 4. Photography

- 説明: 日常の中で出会う風景や瞬間を、写真として記録しています。
- 写真5枚と見出しは `photos`
- リンク: Instagram を見る

### 5. Training

- 説明: トレーニングを習慣化し、心身のコンディションを整えています。
- 表示する数値: 先月の総トレーニング（前月比つき）、今年の総トレーニング時間（年つき）、総継続習慣（開始日つき）、月のトレーニング時間、6ヶ月平均
- 総継続習慣は 2015-09-07 からの期間。ほかの数値は `src/lib/pseudo-training.ts` の擬似データ
- Strava へのリンクは、このセクションには置かない

### 6. About

- 説明: シンプルに、今の自分について。
- 本文: 写真とトレーニングを通じて心身を整えながら、アプリ・Webサイト開発、業務の自動化、産業用サイバーセキュリティの学習に日々取り組んでいます。
- 注記: このサイトは個人の活動をまとめたものです。会社名・勤務地・連絡先情報は掲載していません。
- 肩書き: App & Web Developer / Industrial Cybersecurity Learner / Photographer / Training
- 外部リンク: GitHub / TÜV SÜD / Instagram / Strava（`externalLinks`）

### フッター

- Home
- Privacy Policy
- © 2025 Tatsuya Kakamu

## プライバシーポリシー（`/my_portfolio/privacy/`）

公開中のアプリ「ならべて分割」のポリシー。文章と URL は変えない。

## 検索・共有用の情報

- title: Tatsuya Kakamu | Portfolio
- description: Tatsuya Kakamuのアプリ開発、産業用サイバーセキュリティ、写真、トレーニングをまとめたポートフォリオ。
- OGP の題名と説明は上と同じ。画像は `public/images/ogp.jpg`
