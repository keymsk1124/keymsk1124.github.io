# keymsk1124.github.io

個人開発アプリの紹介ページ、プライバシーポリシー、問い合わせ窓口です。`main` のルートを GitHub Pages で公開しています。

| アプリ | 紹介 | プライバシーポリシー |
|---|---|---|
| ナモカジ | https://keymsk1124.github.io/namokaji/ | https://keymsk1124.github.io/namokaji/privacy.html |

アプリを追加するときは、アプリ名のフォルダを作って `index.html` と `privacy.html` を置き、ルートの `index.html` の一覧に足します。問い合わせは[お問い合わせページ](https://keymsk1124.github.io/namokaji/contact.html)（Google フォーム）で受け付けます。

## ナモカジのストアボタン

`namokaji/index.html` のストアボタンは、正式な App Store URL を入手するまで `href` を付けず、`role="link"`・`aria-disabled="true"` の「App Store で近日公開」を維持します。空の URL や仮の URL へ遷移させません。

Project の申請・公開作業で公開版に切り替えるとき:

1. 正式な App Store URL を入手し、`namokaji/index.html` のストアボタンに同じ URL を `href` として設定し、`aria-disabled="true"` と `role="link"` を外す。
2. 公開後の iPhone 実機 Safari で 53（紹介ページ）と 54（カード表示）の両方を開き、それぞれのストアボタンから正式なページへ到達できることを確認する。
3. 確認した URL、端末、日付、結果を Project の申請・公開作業に記録する。
