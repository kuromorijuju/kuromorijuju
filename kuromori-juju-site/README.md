# 黒守珠々 公式サイト（GitHub Pages用）

このフォルダがサイト一式です。HTML/CSS/JavaScriptだけで作っているので、サーバー代は不要です。

## 1. GitHubで公開する手順

1. GitHubにログイン（アカウントがなければ無料登録）。
2. 右上の `+` → `New repository` を選ぶ。
3. Repository name を `kuromori-juju` にする。
4. `Public` を選び、`Create repository`。
5. このフォルダ内の `index.html` `style.css` `script.js` `README.md` と `images` フォルダをアップロードする。
6. リポジトリの `Settings` → `Pages` を開く。
7. `Build and deployment` の `Deploy from a branch` を選択。
8. Branch を `main`、folder を `/ (root)` にして `Save`。
9. 数分待つと `https://ユーザー名.github.io/kuromori-juju/` で公開されます。

## 2. イラストを追加する方法

1. 画像ファイルを `images` フォルダに入れる。例：`art-04.jpg`
2. `index.html` の `gallery-grid` 内にあるカードをコピーして、画像名・作品名・作者名を変更する。

例：
```html
<button class="art-card" data-image="images/art-04.jpg" data-title="新衣装" data-credit="作者名">
  <div class="art-placeholder">ART 04</div>
  <span>新衣装</span>
  <small>Illust: 作者名</small>
</button>
```
画像を実際に表示するには、`art-placeholder` を次のように変更：
```html
<img class="art-image" src="images/art-04.jpg" alt="新衣装">
```
さらに `style.css` の末尾に追加：
```css
.art-image{width:100%;aspect-ratio:4/5;object-fit:cover;border:1px solid var(--line)}
```

## 3. 最初に変更する場所

- `index.html`：プロフィール、作者名、SNSリンク、二次創作ガイドライン
- `images/`：立ち絵やイラスト画像
- `style.css`：色やデザイン
- `script.js`：メニューと画像拡大の動き

## 注意
- 作者名・SNSリンク・利用許諾などは、公開前に必ず本人の確認が取れた内容にしてください。
- 画像の掲載許可とクレジット表記方法を、各クリエイターに確認してください。
- このテンプレートの二次創作ガイドライン欄は仮文です。正式な全文に差し替えてから公開してください。
