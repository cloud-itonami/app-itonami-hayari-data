# hayari-data

**`cloud-itonami/hayari` が観測した生データの永続層。** DataLad dataset で、実体は
git-annex 経由で `s3.kotobase.net` に置く。git に入るのはポインタと、この README と
`manifest.edn` と `catalog.edn` だけ。

## なぜ永続させるのか（再取得できるのに）

Wikimedia の per-country pageviews は、**多くの国について 2021-01-01 以降なら再取得
できる**。それでもここに置くのは 3 つの理由による:

1. **上流が約束しているのは endpoint であって、保持期間ではない。** WMF は
   Analytics API の [stability policy](https://doc.wikimedia.org/generated-data-platform/aqs/analytics-api/documentation/stability-policy.html)
   で「major version 内では後方互換」を明示している。だが**データがいつまで引けるかを
   約束した文は、API ドキュメントのどこにも無い**。壊れるとしたら endpoint ではなく
   保持の側で、そこには policy が無い
2. **観測した時点のバイトを残す。** 上流が後から値を訂正すると、再取得は
   *今の答え* を返す。分析の再現には *あの日そう見えた* が要る
3. **取れない領域がある。しかもその一部は「過去」ではなく「現在」にある**（次節）

## 再取得の境界は 2 次元で、片方だけが日付である

以前この README は「2021-01-01 以降ならいつでも再取得できる」と書いていた。
**それは誤り。** 境界は 2 つある:

| 次元 | 内容 | 影響 |
|---|---|---|
| **時間** | `top-per-country` は 2021-01-01 より前を返さない | その前は誰にも取れない |
| **国** | [1 期間あたり 100 views 以下の国は、そもそも返らない](https://doc.wikimedia.org/generated-data-platform/aqs/analytics-api/concepts/country-data.html) | **その国はどの日付でも取れない** |

実測: ツバル (TV)・ナウル (NR)・バチカン (VA) は **2026-08-11**——このデータセットが
現に保持している日——に対して 404 を返す。上流自身が 404 の本文でそう言っている:
`"The date(s) you used are valid, but we either do not have data for those date(s),
or the country you asked for is not loaded yet"`。**つまり 404 は「範囲外」を意味しない。**

**2021-01-01 という値は観測であって、文書化された契約ではない。** 上流が文書化して
いる開始日は [2015 年 7 月 1 日](https://doc.wikimedia.org/generated-data-platform/aqs/analytics-api/reference/page-views.html)
で、これは page-view エンドポイント族全体の値であり `top-per-country` には当たらない。
**両者は食い違う。** だから境界は `catalog.edn` の `:catalog/boundary` に
**再実行できる probe として**置いてあり、README の中の日付付きの一文としては置かない。

## 出所と条件（`catalog.edn`）

**このデータセットが持つバイトの出所・ライセンス・その根拠は `catalog.edn` が正本。**
以前はどこにも記録が無く、raw/ のバイトがどの endpoint から来たかを知るには
`cloud-itonami/hayari` のソースを——その時たまたま指している commit で——読むしか
なかった。それはこの repo が持たないと言っている依存そのものだった。

```bash
kbb --backend sci bin/verify_sources.cljk   # 18 件を実際に取得して照合。0=一致 1=不一致 2=測れず
```

**200 が返ることは検証ではない。** ページは書き換わり、API のフィールドは改名される。
だから各出典は `:source/expect-quotes` を宣言し、verifier は**引用が今もそこに在るか**
を見る。解決するのに主張を失った link は、link が無いより悪い——証拠の顔をするから。

## 構造

```
raw/<YYYY-MM-DD>.datoms.edn   その日の生観測（annex）
catalog.edn                   出所・ライセンス・境界 probe（git）
manifest.edn                  dataset のメタデータ（git）
bin/verify_sources.cljk       catalog.edn の再検証（git）
```

⚠ **`corpus/hayari-content.edn` と `corpus/hayari-entities.edn` はまだこの dataset に
存在しない。** `manifest.edn` の `:dataset/licenses` はこの 2 つの条件を宣言しているが、
それは**先に決めてある条件**であって、在るファイルの記述ではない。生成するのは
`hayari` 側の `src/hayari/corpus.cljs`。

**ライセンスは混ざっている。** `raw/**` は 2 つの上流の合成で、**両方 CC0 だが根拠が
別**である——pageviews は [Analytics API の access policy](https://doc.wikimedia.org/generated-data-platform/aqs/analytics-api/documentation/access-policy.html)
が CC0 と宣言し、Wikidata 由来のラベルは [Wikidata:Licensing](https://www.wikidata.org/wiki/Wikidata:Licensing)
が根拠。将来の `corpus/hayari-content.edn` は Wikipedia 由来なので
**CC BY-SA 4.0（帰属 + 継承）**。各レコードにライセンスが刻んであるので、抜粋しても
条件は失われない。

## 観測の注意

`raw/**` の views は **`views_ceil`**——上流がプライバシーのため**切り上げた**
バケット値で、正確な計数ではない。hayari は取り込み時に `:views` へ改名するので、
**この事実が残っているのは `catalog.edn` の引用だけ**である。

## custody

| remote | 置き場 | 独立性 |
|---|---|---|
| `kotobase` | `s3.kotobase.net` → bucket `cloud-itonami-hayari-data` | — |

⚠ **numcopies を独立性の主張に使わないこと。** ADR-2608100100 が実測したとおり、
`kotobase` remote の bytes は B2 の `s3.us-west-004` に落ちる。将来 `b2` remote を
足しても**同一プロバイダ**なので、2 コピーは bucket 削除や鍵 1 本の侵害には耐えるが、
**プロバイダ障害には耐えない**。

```bash
git annex whereis raw/2026-08-08.datoms.edn   # どこに何コピーあるか
git annex get raw/2026-08-08.datoms.edn        # 実体を取る
git annex drop raw/2026-08-08.datoms.edn       # ローカルから落とす（remote に残る）
```

## 正本はこちらではない

観測を作るのは `cloud-itonami/hayari`。ここは**その出力の保管庫**であって、
収集ロジックも判断も持たない。query 面に載るのは hayari 側の
`data/hayari-summary.edn`（要約、git 管理）で、ここの生データは載らない。

**ただし出所の記録はここが持つ**（`catalog.edn`）。バイトを保管する場所が、その
バイトがどこから来たかを別の repo に訊かなければ答えられないなら、保管は完結して
いない。
