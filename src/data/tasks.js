export const CATEGORIES = {
  "HTTP基礎": { label: 'HTTP基礎', color: '#3b82f6' },
  "JavaScript基礎": { label: 'JavaScript基礎', color: '#f59e0b' },
  "Express基礎": { label: 'Express基礎', color: '#10b981' },
  "CRUD": { label: 'CRUD', color: '#8b5cf6' },
  "DB / MongoDB": { label: 'DB / MongoDB', color: '#ef4444' },
  "API設計": { label: 'API設計', color: '#ec4899' },
  "実装": { label: '実装', color: '#6366f1' },
  "改善": { label: '改善', color: '#14b8a6' },
  "認証": { label: '認証', color: '#f97316' },
  "自走": { label: '自走', color: '#6b7280' },
};

export const INITIAL_TASKS = [
  {
    "id": 1,
    "title": "HTTPとは何かを説明できる",
    "category": "HTTP基礎",
    "phase": "Phase1",
    "description": "HTTPがブラウザとサーバーの間で情報をやり取りするための仕組みだと説明する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 2,
    "title": "クライアントとサーバーの違いを理解する",
    "category": "HTTP基礎",
    "phase": "Phase1",
    "description": "クライアントが要求し、サーバーが応答する関係を言葉で説明する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 3,
    "title": "GETの役割を理解する",
    "category": "HTTP基礎",
    "phase": "Phase1",
    "description": "GETがデータ取得に使われることを理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 4,
    "title": "POSTの役割を理解する",
    "category": "HTTP基礎",
    "phase": "Phase1",
    "description": "POSTが新しいデータの作成に使われることを理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 5,
    "title": "PUTとPATCHとDELETEの違いを理解する",
    "category": "HTTP基礎",
    "phase": "Phase1",
    "description": "更新と削除の役割の違いを整理して説明する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 6,
    "title": "URLの基本構造を理解する",
    "category": "HTTP基礎",
    "phase": "Phase1",
    "description": "プロトコル、ドメイン、パスの意味を確認する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 7,
    "title": "クエリパラメータとは何かを理解する",
    "category": "HTTP基礎",
    "phase": "Phase1",
    "description": "URLの末尾に条件を付ける仕組みを理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 8,
    "title": "主要なステータスコードを覚える",
    "category": "HTTP基礎",
    "phase": "Phase1",
    "description": "200、201、400、404、500の意味を説明する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 9,
    "title": "JSONとは何かを理解する",
    "category": "HTTP基礎",
    "phase": "Phase1",
    "description": "JSONがデータのやり取りに使われる形式だと理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 10,
    "title": "リクエストとレスポンスの流れを図にする",
    "category": "HTTP基礎",
    "phase": "Phase1",
    "description": "ブラウザからサーバー、サーバーからブラウザへの流れを書く。",
    "completed": false,
    "note": ""
  },
  {
    "id": 11,
    "title": "letとconstの違いを理解する",
    "category": "JavaScript基礎",
    "phase": "Phase1",
    "description": "再代入できるかどうかの違いを説明する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 12,
    "title": "オブジェクトの基本を理解する",
    "category": "JavaScript基礎",
    "phase": "Phase1",
    "description": "キーと値の組み合わせで情報を持つことを理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 13,
    "title": "配列の基本を理解する",
    "category": "JavaScript基礎",
    "phase": "Phase1",
    "description": "複数の値を順番に持つ仕組みを理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 14,
    "title": "関数の基本を理解する",
    "category": "JavaScript基礎",
    "phase": "Phase1",
    "description": "入力を受け取り処理して結果を返す仕組みを確認する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 15,
    "title": "アロー関数の書き方を理解する",
    "category": "JavaScript基礎",
    "phase": "Phase1",
    "description": "通常の関数との見た目の違いを理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 16,
    "title": "if文で条件分岐を書く",
    "category": "JavaScript基礎",
    "phase": "Phase1",
    "description": "条件によって処理を変える基本を書く。",
    "completed": false,
    "note": ""
  },
  {
    "id": 17,
    "title": "forまたはforEachで繰り返し処理を書く",
    "category": "JavaScript基礎",
    "phase": "Phase1",
    "description": "配列を順番に処理する方法を理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 18,
    "title": "mapを使って配列を変換する",
    "category": "JavaScript基礎",
    "phase": "Phase1",
    "description": "配列から新しい配列を作る感覚をつかむ。",
    "completed": false,
    "note": ""
  },
  {
    "id": 19,
    "title": "filterを使って条件に合う要素を取り出す",
    "category": "JavaScript基礎",
    "phase": "Phase1",
    "description": "絞り込み処理の基本を理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 20,
    "title": "findを使って1件取得する",
    "category": "JavaScript基礎",
    "phase": "Phase1",
    "description": "条件に合う最初の要素を取得する方法を理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 21,
    "title": "非同期処理とは何かを理解する",
    "category": "JavaScript基礎",
    "phase": "Phase1",
    "description": "時間のかかる処理を待つ考え方をざっくりつかむ。",
    "completed": false,
    "note": ""
  },
  {
    "id": 22,
    "title": "Promiseの概念を理解する",
    "category": "JavaScript基礎",
    "phase": "Phase1",
    "description": "非同期処理の結果を扱う箱のようなものと理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 23,
    "title": "async/awaitの書き方を理解する",
    "category": "JavaScript基礎",
    "phase": "Phase1",
    "description": "非同期処理を同期的に見やすく書く方法を理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 24,
    "title": "try/catchの役割を理解する",
    "category": "JavaScript基礎",
    "phase": "Phase1",
    "description": "エラーを捕まえて処理する仕組みを理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 25,
    "title": "export/importの基本を理解する",
    "category": "JavaScript基礎",
    "phase": "Phase1",
    "description": "ファイルを分けて使う仕組みを理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 26,
    "title": "Node.jsとは何かを説明する",
    "category": "Express基礎",
    "phase": "Phase1",
    "description": "JavaScriptをサーバー側で動かす環境だと説明する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 27,
    "title": "Expressとは何かを説明する",
    "category": "Express基礎",
    "phase": "Phase1",
    "description": "Node.jsでWebサーバーを作りやすくする道具だと理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 28,
    "title": "最小のExpressサーバーを読む",
    "category": "Express基礎",
    "phase": "Phase1",
    "description": "app、listen、route の基本構造を目で追う。",
    "completed": false,
    "note": ""
  },
  {
    "id": 29,
    "title": "GETルートを1本作る",
    "category": "Express基礎",
    "phase": "Phase1",
    "description": "GET / で文字列かJSONを返す最小ルートを書く。",
    "completed": false,
    "note": ""
  },
  {
    "id": 30,
    "title": "POSTルートを1本作る",
    "category": "Express基礎",
    "phase": "Phase1",
    "description": "POSTでデータを受け取って返す最小ルートを書く。",
    "completed": false,
    "note": ""
  },
  {
    "id": 31,
    "title": "reqとは何かを理解する",
    "category": "Express基礎",
    "phase": "Phase2",
    "description": "受け取った情報が req に入ることを理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 32,
    "title": "resとは何かを理解する",
    "category": "Express基礎",
    "phase": "Phase2",
    "description": "返す情報を res で送ることを理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 33,
    "title": "res.sendとres.jsonの違いを理解する",
    "category": "Express基礎",
    "phase": "Phase2",
    "description": "文字列とJSONの返し方の違いを確認する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 34,
    "title": "express.jsonミドルウェアの役割を理解する",
    "category": "Express基礎",
    "phase": "Phase2",
    "description": "req.body を使うための設定だと理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 35,
    "title": "ルーティングとは何かを理解する",
    "category": "Express基礎",
    "phase": "Phase2",
    "description": "URLと処理を結びつける考え方を理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 36,
    "title": "ミドルウェアとは何かを理解する",
    "category": "Express基礎",
    "phase": "Phase2",
    "description": "リクエストとレスポンスの途中で処理を挟む仕組みを理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 37,
    "title": "CRUDとは何かを説明する",
    "category": "CRUD",
    "phase": "Phase2",
    "description": "Create、Read、Update、Delete の意味を説明する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 38,
    "title": "Createの役割を理解する",
    "category": "CRUD",
    "phase": "Phase2",
    "description": "新規データを作る処理だと理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 39,
    "title": "Readの役割を理解する",
    "category": "CRUD",
    "phase": "Phase2",
    "description": "データを読む処理だと理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 40,
    "title": "Updateの役割を理解する",
    "category": "CRUD",
    "phase": "Phase2",
    "description": "既存データを更新する処理だと理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 41,
    "title": "Deleteの役割を理解する",
    "category": "CRUD",
    "phase": "Phase2",
    "description": "データを削除する処理だと理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 42,
    "title": "仮データ配列で一覧取得を書く",
    "category": "CRUD",
    "phase": "Phase2",
    "description": "配列をそのまま返す GET 処理を書く。",
    "completed": false,
    "note": ""
  },
  {
    "id": 43,
    "title": "仮データ配列に追加処理を書く",
    "category": "CRUD",
    "phase": "Phase2",
    "description": "POSTで配列に1件追加する処理を書く。",
    "completed": false,
    "note": ""
  },
  {
    "id": 44,
    "title": "仮データ配列から1件取得を書く",
    "category": "CRUD",
    "phase": "Phase2",
    "description": "idを使って1件だけ返す処理を書く。",
    "completed": false,
    "note": ""
  },
  {
    "id": 45,
    "title": "仮データ配列の更新処理を書く",
    "category": "CRUD",
    "phase": "Phase2",
    "description": "idを使って値を書き換える処理を書く。",
    "completed": false,
    "note": ""
  },
  {
    "id": 46,
    "title": "仮データ配列の削除処理を書く",
    "category": "CRUD",
    "phase": "Phase2",
    "description": "idを使って要素を削除する処理を書く。",
    "completed": false,
    "note": ""
  },
  {
    "id": 47,
    "title": "req.paramsを理解する",
    "category": "CRUD",
    "phase": "Phase2",
    "description": "URLの :id などを取得する仕組みを理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 48,
    "title": "req.bodyを理解する",
    "category": "CRUD",
    "phase": "Phase2",
    "description": "送信されたJSONデータを受け取る仕組みを理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 49,
    "title": "バリデーションの必要性を理解する",
    "category": "CRUD",
    "phase": "Phase2",
    "description": "空文字や不足データを防ぐ意味を理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 50,
    "title": "存在しないidに404を返す処理を書く",
    "category": "CRUD",
    "phase": "Phase2",
    "description": "見つからないときに404を返す基本を書く。",
    "completed": false,
    "note": ""
  },
  {
    "id": 51,
    "title": "データベースとは何かを説明する",
    "category": "DB / MongoDB",
    "phase": "Phase2",
    "description": "データを保存して検索しやすくする仕組みだと説明する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 52,
    "title": "MongoDBとは何かを理解する",
    "category": "DB / MongoDB",
    "phase": "Phase2",
    "description": "JSONに近い形で保存するデータベースだと理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 53,
    "title": "Mongooseとは何かを理解する",
    "category": "DB / MongoDB",
    "phase": "Phase2",
    "description": "MongoDBをNode.jsから扱いやすくする道具だと理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 54,
    "title": "MongoDB接続コードを読む",
    "category": "DB / MongoDB",
    "phase": "Phase2",
    "description": "connect 処理の位置と役割を理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 55,
    "title": "スキーマとは何かを理解する",
    "category": "DB / MongoDB",
    "phase": "Phase2",
    "description": "データの形を決める設計図だと理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 56,
    "title": "モデルとは何かを理解する",
    "category": "DB / MongoDB",
    "phase": "Phase2",
    "description": "スキーマから作る操作用の窓口だと理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 57,
    "title": "ToDoのスキーマ項目を考える",
    "category": "DB / MongoDB",
    "phase": "Phase2",
    "description": "title、completed、createdAt など必要な項目を整理する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 58,
    "title": "findの役割を理解する",
    "category": "DB / MongoDB",
    "phase": "Phase2",
    "description": "複数データを取得する基本メソッドを理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 59,
    "title": "findByIdの役割を理解する",
    "category": "DB / MongoDB",
    "phase": "Phase2",
    "description": "id指定で1件取得する方法を理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 60,
    "title": "saveの役割を理解する",
    "category": "DB / MongoDB",
    "phase": "Phase2",
    "description": "新しいデータを保存する方法を理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 61,
    "title": "findByIdAndUpdateの役割を理解する",
    "category": "DB / MongoDB",
    "phase": "Phase2",
    "description": "id指定で更新する方法を理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 62,
    "title": "findByIdAndDeleteの役割を理解する",
    "category": "DB / MongoDB",
    "phase": "Phase2",
    "description": "id指定で削除する方法を理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 63,
    "title": "requiredの意味を理解する",
    "category": "DB / MongoDB",
    "phase": "Phase2",
    "description": "必須項目を設定する意味を理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 64,
    "title": "defaultの意味を理解する",
    "category": "DB / MongoDB",
    "phase": "Phase2",
    "description": "初期値を設定する意味を理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 65,
    "title": "ToDoデータ構造を紙に書く",
    "category": "DB / MongoDB",
    "phase": "Phase2",
    "description": "APIで扱う1件分のデータ構造を書いて整理する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 66,
    "title": "RESTとは何かを理解する",
    "category": "API設計",
    "phase": "Phase2",
    "description": "URLとHTTPメソッドで役割を分ける考え方を理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 67,
    "title": "エンドポイントとは何かを理解する",
    "category": "API設計",
    "phase": "Phase2",
    "description": "APIの窓口となるURLを理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 68,
    "title": "/todos GET の役割を設計する",
    "category": "API設計",
    "phase": "Phase2",
    "description": "一覧取得APIの目的を言語化する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 69,
    "title": "/todos POST の役割を設計する",
    "category": "API設計",
    "phase": "Phase2",
    "description": "作成APIの目的を言語化する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 70,
    "title": "/todos/:id GET の役割を設計する",
    "category": "API設計",
    "phase": "Phase2",
    "description": "1件取得APIの目的を言語化する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 71,
    "title": "/todos/:id PUT の役割を設計する",
    "category": "API設計",
    "phase": "Phase2",
    "description": "更新APIの目的を言語化する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 72,
    "title": "/todos/:id DELETE の役割を設計する",
    "category": "API設計",
    "phase": "Phase2",
    "description": "削除APIの目的を言語化する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 73,
    "title": "レスポンス形式をそろえる重要性を理解する",
    "category": "API設計",
    "phase": "Phase2",
    "description": "成功時と失敗時の返し方を統一する意味を理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 74,
    "title": "201を返す場面を理解する",
    "category": "API設計",
    "phase": "Phase2",
    "description": "新規作成成功時に使うことを理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 75,
    "title": "400を返す場面を理解する",
    "category": "API設計",
    "phase": "Phase2",
    "description": "不正な入力に対して返すことを理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 76,
    "title": "404を返す場面を理解する",
    "category": "API設計",
    "phase": "Phase2",
    "description": "対象が見つからない場合に返すことを理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 77,
    "title": "500を返す場面を理解する",
    "category": "API設計",
    "phase": "Phase2",
    "description": "サーバー内部エラー時に返すことを理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 78,
    "title": "API一覧表を手で書く",
    "category": "API設計",
    "phase": "Phase2",
    "description": "メソッド、URL、役割を表にまとめる。",
    "completed": false,
    "note": ""
  },
  {
    "id": 79,
    "title": "不要なAPIがないか見直す",
    "category": "API設計",
    "phase": "Phase2",
    "description": "シンプルな設計になっているか確認する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 80,
    "title": "ToDo API全体の流れを口で説明する",
    "category": "API設計",
    "phase": "Phase2",
    "description": "リクエストからDB処理までを簡単に説明する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 81,
    "title": "新しいToDo API用プロジェクトを作る",
    "category": "実装",
    "phase": "Phase3",
    "description": "作業用ディレクトリと初期ファイルを用意する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 82,
    "title": "Expressをインストールして起動確認する",
    "category": "実装",
    "phase": "Phase3",
    "description": "最低限のサーバーを動かす。",
    "completed": false,
    "note": ""
  },
  {
    "id": 83,
    "title": "MongoDB接続設定を追加する",
    "category": "実装",
    "phase": "Phase3",
    "description": "接続ファイルまたは接続コードを用意する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 84,
    "title": "ToDoモデルを作成する",
    "category": "実装",
    "phase": "Phase3",
    "description": "スキーマとモデルを用意する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 85,
    "title": "GET /todos を実装する",
    "category": "実装",
    "phase": "Phase3",
    "description": "一覧取得APIをDBベースで実装する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 86,
    "title": "POST /todos を実装する",
    "category": "実装",
    "phase": "Phase3",
    "description": "新規作成APIをDBベースで実装する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 87,
    "title": "GET /todos/:id を実装する",
    "category": "実装",
    "phase": "Phase3",
    "description": "1件取得APIをDBベースで実装する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 88,
    "title": "PUT /todos/:id を実装する",
    "category": "実装",
    "phase": "Phase3",
    "description": "更新APIをDBベースで実装する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 89,
    "title": "DELETE /todos/:id を実装する",
    "category": "実装",
    "phase": "Phase3",
    "description": "削除APIをDBベースで実装する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 90,
    "title": "CRUD全体の動作確認をする",
    "category": "実装",
    "phase": "Phase3",
    "description": "すべての基本APIが動くか確認する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 91,
    "title": "エラーハンドリングを追加する",
    "category": "改善",
    "phase": "Phase3",
    "description": "失敗時に適切なレスポンスを返す処理を入れる。",
    "completed": false,
    "note": ""
  },
  {
    "id": 92,
    "title": "try/catchで各処理を包む",
    "category": "改善",
    "phase": "Phase3",
    "description": "DB処理失敗時にも落ち着いて返せるようにする。",
    "completed": false,
    "note": ""
  },
  {
    "id": 93,
    "title": "入力バリデーションを追加する",
    "category": "改善",
    "phase": "Phase3",
    "description": "titleが空などを防ぐ処理を加える。",
    "completed": false,
    "note": ""
  },
  {
    "id": 94,
    "title": "console.logで処理確認ポイントを作る",
    "category": "改善",
    "phase": "Phase3",
    "description": "最低限のデバッグポイントを追加する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 95,
    "title": "環境変数とは何かを理解する",
    "category": "改善",
    "phase": "Phase3",
    "description": "接続文字列などをコードに直書きしない考え方を理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 96,
    "title": ".envファイルを使う",
    "category": "改善",
    "phase": "Phase3",
    "description": "DB接続情報などを環境変数に移す。",
    "completed": false,
    "note": ""
  },
  {
    "id": 97,
    "title": "フォルダ構成を整理する",
    "category": "改善",
    "phase": "Phase3",
    "description": "routes、models、controllersなどの役割を分ける。",
    "completed": false,
    "note": ""
  },
  {
    "id": 98,
    "title": "routesを分割する",
    "category": "改善",
    "phase": "Phase3",
    "description": "ルート定義を専用ファイルに分ける。",
    "completed": false,
    "note": ""
  },
  {
    "id": 99,
    "title": "controllerを分割する",
    "category": "改善",
    "phase": "Phase3",
    "description": "実際の処理を別ファイルに分ける。",
    "completed": false,
    "note": ""
  },
  {
    "id": 100,
    "title": "現時点のAPIを完成版として保存する",
    "category": "改善",
    "phase": "Phase3",
    "description": "一度区切りとして動く状態を確保する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 101,
    "title": "server起動からレスポンスまでの流れを説明する",
    "category": "改善",
    "phase": "Phase3",
    "description": "どのファイルが最初に動くかを説明する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 102,
    "title": "GET /todos の処理を1行ずつ読む",
    "category": "改善",
    "phase": "Phase3",
    "description": "何がどの順で動くかを追う。",
    "completed": false,
    "note": ""
  },
  {
    "id": 103,
    "title": "POST /todos の処理を1行ずつ読む",
    "category": "改善",
    "phase": "Phase3",
    "description": "受け取り、保存、返却の流れを追う。",
    "completed": false,
    "note": ""
  },
  {
    "id": 104,
    "title": "PUT /todos/:id の処理を1行ずつ読む",
    "category": "改善",
    "phase": "Phase3",
    "description": "更新処理の流れを理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 105,
    "title": "DELETE /todos/:id の処理を1行ずつ読む",
    "category": "改善",
    "phase": "Phase3",
    "description": "削除処理の流れを理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 106,
    "title": "不要な変数や処理がないか確認する",
    "category": "改善",
    "phase": "Phase3",
    "description": "読みやすさのために余計なものを減らす。",
    "completed": false,
    "note": ""
  },
  {
    "id": 107,
    "title": "処理を小さな関数に分けられるか考える",
    "category": "改善",
    "phase": "Phase3",
    "description": "読みやすい単位に分割する視点を持つ。",
    "completed": false,
    "note": ""
  },
  {
    "id": 108,
    "title": "変数名と関数名を見直す",
    "category": "改善",
    "phase": "Phase3",
    "description": "役割が分かる名前になっているか確認する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 109,
    "title": "エラー文言を見直す",
    "category": "改善",
    "phase": "Phase3",
    "description": "自分が見て分かるメッセージに整える。",
    "completed": false,
    "note": ""
  },
  {
    "id": 110,
    "title": "成功レスポンスの形を統一する",
    "category": "改善",
    "phase": "Phase3",
    "description": "dataやmessageの構成をそろえる。",
    "completed": false,
    "note": ""
  },
  {
    "id": 111,
    "title": "Postmanまたは代替ツールでGET確認する",
    "category": "改善",
    "phase": "Phase3",
    "description": "一覧取得を外部ツールから実行する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 112,
    "title": "Postmanまたは代替ツールでPOST確認する",
    "category": "改善",
    "phase": "Phase3",
    "description": "データ作成を外部ツールから実行する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 113,
    "title": "curlでGETを叩いてみる",
    "category": "改善",
    "phase": "Phase3",
    "description": "CLIからAPIを呼ぶ体験をする。",
    "completed": false,
    "note": ""
  },
  {
    "id": 114,
    "title": "READMEに起動方法を書く",
    "category": "改善",
    "phase": "Phase3",
    "description": "他人が見ても動かせる説明を書く。",
    "completed": false,
    "note": ""
  },
  {
    "id": 115,
    "title": "READMEにAPI一覧を書く",
    "category": "改善",
    "phase": "Phase3",
    "description": "メソッド、URL、役割を簡潔に書く。",
    "completed": false,
    "note": ""
  },
  {
    "id": 116,
    "title": "GitHubのリポジトリ説明を整える",
    "category": "改善",
    "phase": "Phase3",
    "description": "このAPIで何ができるか短く説明する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 117,
    "title": "Issue単位でやったことを整理する",
    "category": "改善",
    "phase": "Phase3",
    "description": "何を直したか後で追えるようにする。",
    "completed": false,
    "note": ""
  },
  {
    "id": 118,
    "title": "コミットメッセージを見直す",
    "category": "改善",
    "phase": "Phase3",
    "description": "後から見て内容が分かる文章にする。",
    "completed": false,
    "note": ""
  },
  {
    "id": 119,
    "title": "簡単なデプロイ方法を調べて候補を決める",
    "category": "改善",
    "phase": "Phase3",
    "description": "Renderなどに出す前提で整理する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 120,
    "title": "完成版としてもう一度動作確認する",
    "category": "改善",
    "phase": "Phase3",
    "description": "README通りに起動して正常動作を確認する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 121,
    "title": "他人に説明するつもりでAPI概要を書く",
    "category": "改善",
    "phase": "Phase3",
    "description": "何のAPIで、誰向けかを文章にする。",
    "completed": false,
    "note": ""
  },
  {
    "id": 122,
    "title": "声に出してAPIの流れを説明する",
    "category": "改善",
    "phase": "Phase3",
    "description": "口で説明できるか確認する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 123,
    "title": "API設計の無駄がないか見直す",
    "category": "改善",
    "phase": "Phase3",
    "description": "URLや役割が分かりやすいか確認する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 124,
    "title": "DB項目を見直す",
    "category": "改善",
    "phase": "Phase3",
    "description": "必要な項目だけに絞れているか確認する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 125,
    "title": "セキュリティの基本を調べる",
    "category": "認証",
    "phase": "Phase3",
    "description": "入力値、秘密情報、認証の重要性を把握する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 126,
    "title": "認証とは何かを理解する",
    "category": "認証",
    "phase": "Phase3",
    "description": "誰が使っているかを確認する仕組みだと理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 127,
    "title": "JWTとは何かをざっくり理解する",
    "category": "認証",
    "phase": "Phase3",
    "description": "ログイン後に本人確認情報を持つ仕組みだと理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 128,
    "title": "ユーザー情報に必要な項目を考える",
    "category": "認証",
    "phase": "Phase3",
    "description": "email、password など最低限の項目を整理する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 129,
    "title": "ログインAPIの流れを文章で書く",
    "category": "認証",
    "phase": "Phase3",
    "description": "受信、照合、トークン発行の流れを整理する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 130,
    "title": "認証付きAPIの意味を理解する",
    "category": "認証",
    "phase": "Phase3",
    "description": "ログイン済みの人だけ使えるAPIの考え方を理解する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 131,
    "title": "AIなしでGET /todos を紙に書いてみる",
    "category": "自走",
    "phase": "Phase4",
    "description": "頭の中だけでなく自分の手で流れを書き出す。",
    "completed": false,
    "note": ""
  },
  {
    "id": 132,
    "title": "AIなしでPOST /todos を紙に書いてみる",
    "category": "自走",
    "phase": "Phase4",
    "description": "受け取りから保存までを自分で整理する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 133,
    "title": "AIなしでPUT /todos/:id を紙に書いてみる",
    "category": "自走",
    "phase": "Phase4",
    "description": "更新処理の流れを自分で整理する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 134,
    "title": "AIなしでDELETE /todos/:id を紙に書いてみる",
    "category": "自走",
    "phase": "Phase4",
    "description": "削除処理の流れを自分で整理する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 135,
    "title": "エラー処理の基本分岐を自分で考える",
    "category": "自走",
    "phase": "Phase4",
    "description": "400、404、500の返し方を自分で整理する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 136,
    "title": "DB操作に必要なメソッドを自分で思い出す",
    "category": "自走",
    "phase": "Phase4",
    "description": "find、save、update、delete などを整理する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 137,
    "title": "新しいAPIを1つ設計してみる",
    "category": "自走",
    "phase": "Phase4",
    "description": "例として completed の切り替えAPIなどを設計する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 138,
    "title": "新しいエンドポイントを1本追加する",
    "category": "自走",
    "phase": "Phase4",
    "description": "設計したAPIを実際に1本追加する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 139,
    "title": "小さな追加機能を1つ作る",
    "category": "自走",
    "phase": "Phase4",
    "description": "検索、完了絞り込みなど小機能を1つ実装する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 140,
    "title": "1機能だけ完全に自力で実装する",
    "category": "自走",
    "phase": "Phase4",
    "description": "AIを見ずに小さな機能を最後まで作る。",
    "completed": false,
    "note": ""
  },
  {
    "id": 141,
    "title": "ToDo APIをゼロから紙に設計する",
    "category": "自走",
    "phase": "Phase4",
    "description": "URL、メソッド、項目、流れを整理する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 142,
    "title": "必要なフォルダ構成を紙に書く",
    "category": "自走",
    "phase": "Phase4",
    "description": "models、routes、controllers などを整理する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 143,
    "title": "ゼロからプロジェクト作成を始める",
    "category": "自走",
    "phase": "Phase4",
    "description": "新規ディレクトリで最初から組み直し始める。",
    "completed": false,
    "note": ""
  },
  {
    "id": 144,
    "title": "CRUDの骨組みを自力で作る",
    "category": "自走",
    "phase": "Phase4",
    "description": "最低限のAPIルートを自分で用意する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 145,
    "title": "エラー処理を自力で追加する",
    "category": "自走",
    "phase": "Phase4",
    "description": "基本的な失敗時レスポンスを自力で加える。",
    "completed": false,
    "note": ""
  },
  {
    "id": 146,
    "title": "DB接続を自力で追加する",
    "category": "自走",
    "phase": "Phase4",
    "description": "接続設定を調べつつも自分主体で書く。",
    "completed": false,
    "note": ""
  },
  {
    "id": 147,
    "title": "ゼロから作ったAPIの動作確認をする",
    "category": "自走",
    "phase": "Phase4",
    "description": "一覧、作成、更新、削除の確認をする。",
    "completed": false,
    "note": ""
  },
  {
    "id": 148,
    "title": "ゼロから作ったAPIを口で説明する",
    "category": "自走",
    "phase": "Phase4",
    "description": "自分で作った構成と流れを説明する。",
    "completed": false,
    "note": ""
  },
  {
    "id": 149,
    "title": "GitHubに公開できる形へ整える",
    "category": "自走",
    "phase": "Phase4",
    "description": "README、起動方法、概要説明を整える。",
    "completed": false,
    "note": ""
  },
  {
    "id": 150,
    "title": "ポートフォリオとして説明文を作る",
    "category": "自走",
    "phase": "Phase4",
    "description": "何を学び、何を自力でできるようになったかを書く。",
    "completed": false,
    "note": ""
  }
];
