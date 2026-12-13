# Style Atlas — UIデザイン図鑑

デザインの考え方を、用途に合わせた架空サイトで体験できる図鑑です。各デモのヘッダーから、単独で動く HTML・CSS・JavaScript と素材を ZIP で取得できます。

[図鑑を開く](https://techweit.github.io/style-atlas/) · [ビルドと公開の履歴](https://github.com/techweit/style-atlas/actions/workflows/pages.yml)

## ローカルで確認する

Node.js 24 と Python 3.9 以上を使用します。追加パッケージのインストールは不要です。

```sh
node scripts/build-examples.cjs
python3 scripts/check-build.py
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

[ローカルの図鑑](http://127.0.0.1:8080/) を開きます。編集後はビルドを再実行してください。ビルドのたびに dist/ を作り直します。

## 編集箇所

| ディレクトリ | 内容 |
| --- | --- |
| public/ | 一覧、検索、保存、テーマ、表示順、デモのナビゲーション |
| styles/ | デザイン名、説明、分類、検索タグ、見本 SVG、スタイル定義 |
| mocks/ | 各デモのマークアップ・操作・追加コンテンツ、写真素材 |
| scripts/ | 生成処理、共通 UI、個別 ZIP の作成、検証 |

新しいデザインは styles/ と mocks/ の同じ分類に、同一の ID で追加します。詳細な作例は mocks/glass.cjs などに分けられます。写真を使用する場合は mocks/photos/ に ID と同名の WebP を置き、デモから `./photo.webp` を参照します。リンクや画像には相対パスを使います。

## GitHub Pages

リポジトリの Settings → Pages → Build and deployment → Source で GitHub Actions を選択します。

- main に対するプルリクエストではビルドと検証を行います。
- main への push では、検証後に dist/ を GitHub Pages に公開します。
- 手動で再公開する場合は Actions → Deploy Style Atlas to GitHub Pages → Run workflow で main を指定します。
