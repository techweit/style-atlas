# Style Atlas — UIデザイン図鑑

架空のサイトやアプリを操作しながら、デザイン手法を見比べる図鑑です。一覧は Vue 3、デモは作品ごとに独立した HTML・CSS・JavaScript で実装します。Vite のマルチページビルドで、静的ホストに置けるファイルを生成します。

## 開発

Node.js 24 と Yarn 4 を使います。Yarn のバージョンは `package.json` の `packageManager` で指定しています。Corepack を使う環境で `yarn` コマンドがない場合は、初回に `corepack enable` を実行します。

```sh
yarn install --immutable
yarn run dev
```

ローカルサーバーの URL は起動時に表示されます。ビルドと配布物の確認には次のコマンドを使います。

```sh
yarn run build
yarn run preview
```

ビルドは `dist/` を再作成し、全ページのリンク、前後のデモ、素材、サムネイル、ZIP のファイル名と内容を検査します。Python、ブラウザ、外部 API は不要です。通常の配布物にはソースマップを含めません。調査用には `yarn vite build --sourcemap` が使えます。

## デモを1件追加する

`demo/` 直下に英小文字・数字・ハイフンからなるディレクトリを1つ作ります。例えば `demo/field-notes/` なら、URL は `./demo/field-notes/`、保存 ID は `field-notes` です。ID を変更すると以前の URL と保存済みの対応が切れるため、公開した ID は保ちます。

まずは [最小構成](tests/fixtures/probe/) をコピーし、次の3ファイルを編集します。写真を使う例は [Editorial](demo/editorial/)、操作が多い例は [Glassmorphism](demo/glass/)、JS でフォーム部品を作る例は [Kanban](demo/kanban/) にあります。

| ファイル | 役割 |
| --- | --- |
| `demo.json` | 必須。デザイン名、分類、特徴、検索・表示情報 |
| `index.html` | 必須。作例の完全な HTML 文書。`title` をカードの作例名に使用 |
| `style.css` | 必須。デザイン独自の書体、レイアウト、部品、画面幅ごとの調整 |
| `script.js` | 任意。作例固有の操作を実装する通常のスクリプト |
| `assets/` | 任意。画像・音声・フォントなどを格納。サブディレクトリも使用可能 |
| `thumbnail.svg` または `thumbnail.webp` | 任意。片方を指定。省略するとデザイン名とカテゴリから SVG を自動作成 |

### メタデータ

```json
{
  "name": "Field Notes",
  "nameJa": "フィールドノート",
  "category": "印刷・編集",
  "description": "野外で採取した記録を、手書きの注釈と方眼紙の罫線を使って整理します。",
  "tags": ["方眼", "手書き"],
  "aliases": ["観察日誌"]
}
```

先頭4項目が必須です。任意の `order` は数値の小さい順に並び、未指定の作品は末尾に加わります。同順位は ID 順です。`references` には `{ "label": "資料名", "url": "https://example.org/" }` の配列を指定できます。カテゴリ名はそのままナビに反映されます。紛らわしい全半角や空白の違いは起動・ビルド時に検出します。

### HTML と操作

```html
<!doctype html>
<html lang="ja">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>山の記録帳｜十二月の観察</title>
    <link rel="stylesheet" href="./style.css">
  </head>
  <body>
    <header data-atlas-nav>山の記録帳</header>
    <main class="mock">
      <h1>朝の森で見つけた足跡</h1>
      <p>12月6日、午前7時。薄雪の残る林道で、二列に続く小さな足跡を見つけた。</p>
    </main>
  </body>
</html>
```

- `data-atlas-nav` を付けた要素の末尾に、公開版だけ図鑑の操作を追加します。`header` が1個なら属性を省略できます。複数ある場合は挿入先を1つ指定します。配置と折り返しは各デモで調整します。
- 用途に合った構成を作例側で設計します。`.mock` は共通の入力部品スタイルを利用する領域です。CSS は共通の基礎スタイル、個別の `style.css`、操作部品の順で適用されます。`:root` の `--paper`、`--ink`、`--accent`、`--panel`、`--line`、`--font`、`--radius` などで色や書体を、`--grip`、`--knob`、`--modal-face` などで質感を調整できます。
- 作例に必要な JS は `<script src="./script.js" defer></script>` として読み込みます。展開した ZIP をオフラインで開けるよう、ライブラリの外部配信やサーバー側処理に依存せず、画像などは `./assets/photo.webp` のように相対参照します。`assets/` は公開されるため配布用ファイルだけを置きます。シンボリックリンクや隠しファイルは使えません。
- 本文の `button`、`text`、`range`、`select`、`checkbox`、`radio`、`details`、`dialog` を検査し、不足分だけを末尾の「UI部品を試す」に追加します。JS で後から作る部品は `"dynamicControls": ["select"]` のようにメタデータに申告します。全種類があるときは部品見本を出しません。

開発中はフォルダの追加・改名・削除やメタデータの変更を監視します。登録用の配列やルート定義の編集は不要です。静的ホストで更新を反映するには再ビルドが必要です。

## ソースの役割

| 場所 | 担当 |
| --- | --- |
| `src/catalog/` | 一覧の Vue コンポーネント、検索・表示条件と URL の同期 |
| `src/shared/` | 検索、保存、テーマの共通関数。ブラウザの保存キーは `style-atlas.saved` と `style-atlas.theme` |
| `src/demo-ui/` | Shadow DOM の図鑑ナビ、入力部品の動作、不足部品の見本 |
| `tools/catalog/` | ディレクトリ走査、Zod 検証、表示順と前後リンクの決定 |
| `tools/demo/` | parse5 による構造解析、公開版と単体版の組み立て、fflate による ZIP 作成 |
| `tools/vite/atlas.js` | Vite の複数エントリー、仮想モジュール、開発時の更新、静的ファイル出力 |
| `tools/check-build.js` | 配布物の整合性検査 |

一覧が使う `virtual:atlas-catalog` には一覧に必要な情報だけを渡します。各デモは文書ごと切り替わります。図鑑のテーマはシステムに追従し、ライト・ダークを明示的に選べます。デモ本体は各作品の配色を維持します。

## 配布形式

| 出力 | 内容 |
| --- | --- |
| `dist/index.html` | 検索・絞り込み・保存済み表示を備える図鑑トップ |
| `dist/demo/<id>/` | 作例と図鑑ナビ。旧 URL `demo/?style=<id>` からも遷移可能 |
| `dist/specimens/<id>.*` | 一覧のサムネイル |
| `dist/examples/<id>/` | 図鑑用ナビを含まない単体版。必要な共通ファイルを `atlas-ui/` に同梱 |
| `dist/downloads/<id>.zip` | 単体版と同じファイル一式。展開後に `index.html` を直接開ける |

配布先がドメイン直下でもサブディレクトリでも参照できるよう Vite の `base` は `./` です。

## GitHub Pages

[公開ワークフロー](.github/workflows/pages.yml) は Node.js 24 とプロジェクト指定の Yarn を使い、`yarn install --immutable`、`yarn run test`、`yarn run build` の順に実行します。

- `main` 向けのプルリクエストでは、単体テストとビルド、配布物の検証まで行います。
- `main` への push または `main` を選んだ手動実行では、検証に成功した `dist/` を GitHub Pages に公開します。

## テスト

`yarn run test` はブラウザ不要の単体テストです。ブラウザ試験では Playwright の Chromium を使います。既存の実行ファイルは `CHROMIUM_PATH` でも指定できます。

```sh
yarn run test
yarn playwright install chromium
yarn run build
yarn run test:e2e
yarn run test:registration
```

`test:e2e` は一覧・代表作の操作、全デモの 320・375・768・1280 px 表示、ZIP のオフライン起動を調べます。`test:registration` は一時コピーで開発サーバーとビルドを実行し、仮の1件の追加・メタデータ更新・エラーからの復帰・削除を確認します。
