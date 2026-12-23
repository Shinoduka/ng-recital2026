# Leave a Note — Next grooove 2026年度公演

GitHub main の 2026年12月21日コミット 9b5ff240140df0948d26fa55988709c4ff4abdef をベースに、既存のアニメーション・画像・カード表示・戻る操作を残した追加実装です。
公演全体への感想はカード画面の右下から、演目への感想は詳細画面の末尾から投稿できます。
最後のカードではコピー付きのボタンを表示します。自動ポップアップはありません。

## 既存プロジェクトへの導入

1. 現在のプロジェクトをバックアップしてください。12月21日のコミット 9b5ff24 以降に変更している場合は差分を確認してください。
2. zip 内の src/ にある4ファイルを、既存プロジェクトの App.tsx があるディレクトリに配置します。
   App.tsx のみ置き換え、LeaveNote.tsx / LeaveNote.css / noteFirestore.ts は新規追加します。
   App.css、OverdriveBackground.css、performances.ts 等は既存のまま使用します。
3. 同梱の package.json / package-lock.json をプロジェクトルートに置いてから npm install を実行します（firebase 依存関係追加済み）。
4. Firebase Console でプロジェクト pamphlet-464001 を開き、プロジェクト設定 > マイアプリから
   Web アプリの firebaseConfig を確認します。Web アプリがない場合は登録します。
   env.notes.example の内容をプロジェクトルートの .env.local に追加し、
   apiKey と appId を設定してください。Vite の VITE_ 環境変数は公開クライアント設定です。
   サービスアカウントや秘密鍵は絶対に入れないでください。
5. Firebase Authentication > Sign-in method で匿名認証を有効にします。
6. Cloud Firestore が未作成の場合は作成し、Firestore のルールに
   firestore-notes-rule.txt の match ブロックを追加して公開します。
   既存ルールを上書きしないでください。別の広い許可が投稿一覧の読取や更新を許可していないかも確認してください。
7. npm run dev で確認、npm run build でビルドします。
8. 同梱の .github/workflows/firebase-hosting.yml を同じ位置に上書きします（ビルド時に環境変数を渡す設定を追加済み）。
   GitHub リポジトリ > Settings > Secrets and variables > Actions の Variables または Secrets に
   VITE_FIREBASE_API_KEY、VITE_FIREBASE_APP_ID、VITE_FIREBASE_AUTH_DOMAIN を設定してください。
   .env.local はコミットしないでください。main への push は本番自動デプロイを起動するため、先に Firebase 設定を済ませます。

## Firestore

コレクション: pamphletNotes_2026（2026年度／2027年開催の想定）
- comment: string（最大1000文字）
- performanceId: null（全体）または M01 など
- anonymousUid: Firebase 匿名認証の内部ID（名前・メールアドレスは入力不要）
- createdAt: Firestore のサーバー時刻

投稿は Firebase Console > Firestore Database > Data で運営が確認できます。
観客は投稿を閲覧・編集・削除できません。管理画面の新設は含めていません。
公開前には App Check の監視と強制適用、予算アラート、必要ならサーバー側のレート制限も検討してください。
匿名認証とルールだけでは悪意ある大量投稿は防ぎきれません。

## 確認項目

- 全体／演目の感想が別々に保存され、正しい performanceId になる。
- 空欄は送信不可、ひとことは送信可能、送信中の連打は無効。
- 閉じて再度開いても入力途中の内容が保持される（端末内のローカル保存）。
- 送信成功後にのみ Thank you. が表示される。失敗時は入力を残す。
- スマホの戻るボタンで、コメント欄 → 元の詳細またはカード画面に戻る。
- iPhone/Android のキーボード表示時に送信ボタンをスクロールして操作できる。
- Firebase Consoleで投稿を確認し、一般クライアントの読取は拒否されることを確認。

本番 Firebase への接続設定・ルール公開・デプロイは未実施です。GitHub 本体は変更していません。

検証: 取得した実リポジトリに変更を適用し、npm install firebase および npm run build が成功しました。
