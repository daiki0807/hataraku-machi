# はたらく町

小学5年生向けの社会科ミニゲーム。WebGL 2対応のブラウザで、住人を選んで工夫と理由を考えます。音は初期状態でオフです。回答はページを開いている間だけメモリーに置きます。コピーした文章は端末のクリップボードに残ります。

- [自動車をつくる町](https://daiki0807.github.io/hataraku-machi/)
- [見た目と動きの調整](https://daiki0807.github.io/hataraku-machi/?edit=1)

## 教材の変更

data/automobile.json を編集します。missions は3件で、各 choices は3件、各 reasons は4件です。best が true の理由を工夫ごとに1つだけ指定します。feedback はその理由を選んだときの解説です。理由は毎回並び替えます。ruby は難しい語と読みの対応表です。未確認の記述がある場合、その項目に "reviewStatus" を "要確認" として追記し、公開前に見直します。場面は学習用に創作したものです。

別の産業には同じ構造で data/agriculture.json や data/fishery.json を追加し、theme を farm または port に設定します。?industry=agriculture や ?industry=fishery で起動します。使える背景は factory、farm、port です。オリジナルの建物などを増やす場合は src/world.js を編集します。

## 調整

変更前はページを開いたときの値、変更後は作業中の値です。保存ボタンは変更後の設定だけをこのブラウザに名前付きで保存します。同名は上書きです。書き出したファイルを config/appearance.json に反映して公開すれば全端末に適用できます。調整用URLを知っている人が自分の画面を調整できます。サイトを書き換える機能はありません。

## 開発

静的ファイルとして main のルートから GitHub Pages で配信します。ローカル確認は python3 -m http.server 8157 --bind 127.0.0.1 を実行し http://127.0.0.1:8157/ を開きます。Node.js で node test.mjs を実行すると自動車教材の構造と回答の組み合わせを検査します。

3D形状は基本図形から生成。vendor/three.js は Three.js 0.187.0 とその RoundedBoxGeometry を必要な範囲でまとめたものです。[MITライセンス](vendor/THREE-LICENSE.txt) を同梱しています。
