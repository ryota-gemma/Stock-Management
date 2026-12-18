# README

## 食品棚&冷蔵庫 在庫管理アプリ

食品棚と冷蔵庫の現状の在庫状況を把握することができる。<br>
使い方として、購入してきた食品を冷蔵庫や食品棚に陳列する際に、「食品名」、「保管場所」、「数量」、「賞味期限」を入力しておくといつでもアプリで確認できる。<br>
<例><br>
スーパーでの買い物中に「家に牛乳あったかな？」と思ったら、このアプリを活用して再度購入することを防ぐことができる。<br>
食品の賞味期限も記入できるので、よく消費する食品は賞味期限を確認して、期日が近いから買っておこう。という使い方も可能。

## 使用している技術

### フロントエンド

- React
- Vite
- Chakra UI

### バックエンド

- Node.js
- Express
- Knex.js

### テスト

- mocha
- chai

## 起動手順

- セットアップ <br>
  backディレクトリに移動　`cd back` <br>
  Packageをinstallする　`npm install` <br>
  <br>
  大元のディレクトリに戻る　`cd ..` <br>
  <br>
  frontディレクトリに移動　`cd front` <br>
  Packageをinstallする　`npm install` <br>
  <br>
  大元のディレクトリに戻っておく　`cd ..` <br>
  <br>

- .envファイルの作成 <br>
  backディレクトリに移動　`cd back` <br>
  .envファイルを作成　`touch .env` <br>
  中身の記入(USERには自分のユーザー名、NAMEにはデータベース名を記入)　<br>
  `DB_USER=`<br>
  `DB_PASSWORD=`<br>
  `DB_NAME=`<br>
  <br>

- DBの作成（初期状態：backディレクトリ）<br>
  psqlに入る　`psql postgres` <br>
  DBを作成（.envのNAMEでつけたDB名）　`CREATE DATABASE (DB名);` <br>
  <br>

- テーブルの作成と初期データを挿入（初期状態：backディレクトリ）<br>
  migrateの実行　`npx knex migrate:latest` <br>
  seedの実行　`npx knex seed:run` <br>
  <br>

- バックエンドとフロントエンドの起動（初期状態：backディレクトリ）<br>
  バックエンドの起動　`npm run dev` <br>
  <br>
  大元のディレクトリに戻る　`cd ..` <br>
  <br>
  frontディレクトリに移動　`cd front` <br>
  フロントエンドの起動　`npm run dev` <br>
  <br>

- ブラウザへのアクセス<br>
  ブラウザでURL（http://localhost:5173）にアクセスする

## エンドポイント一覧

- GET <br>
  DBから食品のデータを取得して表示する。<br>
  食品棚と冷蔵庫に分けて表示している。<br>
  <br>
- POST <br>
  画面で追加した食品を、DBに追加して画面にも表示することができる。<br>
  <br>
- DELETE <br>
  画面で削除ボタンを押すと、その食品がDBから削除され、画面からも削除される

## さらなるUPDATE要素

- 検索機能の追加　→確認したい食品があるかをすぐに検索
- 賞味期限アラート　→１ヶ月以内のものを表示して、使用を促す機能の追加
- 食品の読み取り簡易化　→バーコードを読み取って、入力完了
