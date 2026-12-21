# README

## 食品棚&冷蔵庫 在庫管理アプリ

食品棚と冷蔵庫の現状の在庫状況の把握が可能<br>

### 使用方法

購入してきた食品を冷蔵庫や食品棚に陳列する際、「食品名」、「保管場所」、「数量」、「賞味期限」を入力<br>
食品を使用する際は、削除ボタンで食品を削除<br>

### 機能

購入した食品の新規追加<br>
食品使用後の削除機能<br>
在庫の有無を確認できる検索機能<br>
賞味期限を近い順に表示する並び替え機能<br>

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

- 賞味期限アラート　→１ヶ月以内のものを表示して、使用を促す機能の追加
- 食品の読み取り簡易化　→バーコードを読み取って、入力完了
