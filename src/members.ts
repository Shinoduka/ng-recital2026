export type Member = {
  id: string;
  name: string;
  furigana: string;
  photo?: string;
};

export const members: Member[] = [
  // { id: "A001", name: "じゅん", furigana: "じゅん" },
  // { id: "A003", name: "ひろき", furigana: "ひろき" },
  // { id: "A004", name: "pepe", furigana: "ぺぺ" },    
  // { id: "A007", name: "T.takashi", furigana: "たかし" },
  // { id: "A017", name: "まも", furigana: "まも" },
  // { id: "A018", name: "デラ", furigana: "でら" },
  // { id: "A021", name: "Kazuki", furigana: "かずき" },
  // { id: "A028", name: "あゆむん", furigana: "あゆむん" },
  // { id: "A030", name: "shin", furigana: "しん" },
  // { id: "A040", name: "KAORU", furigana: "かおる" },
  // { id: "A043", name: "しょうご", furigana: "しょうご" },
  // { id: "A047", name: "Kyoya", furigana: "きょうや" },
  // { id: "A052", name: "Takuya", furigana: "たくや" },
  // { id: "A069", name: "こぺ", furigana: "こぺ" },
  // { id: "A081", name: "シュウ", furigana: "しゅう" },
  // { id: "A083", name: "たくと", furigana: "たくと" },
  // { id: "A086", name: "エイト", furigana: "えいと" },
  // { id: "A087", name: "マサト", furigana: "まさと" },
  // { id: "A089", name: "たけし", furigana: "たけし" },
  // { id: "A108", name: "ティム", furigana: "てぃむ" },
  // { id: "A110", name: "zia", furigana: "じあ" },
  // { id: "A112", name: "しゅんすけ", furigana: "しゅんすけ" },
  // { id: "A114", name: "しんや", furigana: "しんや" },
  // { id: "A117", name: "りょうま", furigana: "りょうま" },
  // { id: "A120", name: "たく", furigana: "たく" },
  // { id: "A122", name: "龍", furigana: "りゅう" },
  // { id: "A123", name: "YUDAI", furigana: "ゆうだい" },
  // { id: "A124", name: "きゅう", furigana: "きゅう" },
  // { id: "A126", name: "シンヤ", furigana: "しんや" },
  // { id: "A127", name: "TOSHIKI", furigana: "としき" },
  // { id: "A130", name: "コウヨウ", furigana: "こうよう" },
  // { id: "A133", name: "たかお", furigana: "たかお" },
  // { id: "A134", name: "マツカワ", furigana: "まつかわ" },
  // { id: "A137", name: "kunitaka", furigana: "くにたか" },
  // { id: "A138", name: "まさかず", furigana: "まさかず" },
  // { id: "A140", name: "たつや", furigana: "たつや" },
  // { id: "A141", name: "Toki", furigana: "とき" },
  // { id: "A143", name: "らい", furigana: "らい" },
  // { id: "A145", name: "TAO", furigana: "たお" },
  // { id: "A146", name: "マサト", furigana: "まさと" },
  // { id: "A147", name: "Ryo", furigana: "りょう" },
  // { id: "A152", name: "ガン", furigana: "がん" },
  // { id: "A160", name: "ばや", furigana: "ばや" },
  // { id: "A161", name: "けんいち", furigana: "けんいち" },
  // { id: "A162", name: "えいじろう", furigana: "えいじろう" },
  // { id: "A163", name: "しろ", furigana: "しろ" },
  // { id: "A164", name: "ヒロ", furigana: "ひろ" },
  // { id: "A166", name: "もっちー", furigana: "もっちー" },
  // { id: "A167", name: "カズキ", furigana: "かずき" },
  // { id: "A173", name: "Constantin", furigana: "こんすたんてぃん" },
  //ここから出演者
  { id: "A002", name: "zilch", furigana: "ぢる" },
  { id: "A005", name: "macotsu_", furigana: "まこつ" },
  { id: "A008", name: "ぱずる", furigana: "ぱずる" },
  { id: "A012", name: "やすくに", furigana: "やすくに" },
  { id: "A014", name: "のぶゆき", furigana: "のぶゆき" },
  { id: "A016", name: "Yossy", furigana: "よっしー" },
  { id: "A019", name: "せいち", furigana: "せいち" },
  { id: "A020", name: "まさき", furigana: "まさき" },
  { id: "A025", name: "Shinsaku", furigana: "しんさく" },
  { id: "A029", name: "Shota", furigana: "しょーた" },
  { id: "A038", name: "ひかる", furigana: "ひかる" },
  { id: "A041", name: "ゆうと", furigana: "ゆうと" },
  { id: "A044", name: "KG", furigana: "けーじー" },
  { id: "A045", name: "友哉", furigana: "ともや" },
  { id: "A046", name: "みずき", furigana: "みずき" },
  { id: "A050", name: "ゆうへい", furigana: "ゆうへい" },
  { id: "A055", name: "こうき", furigana: "こうき" },
  { id: "A057", name: "づま", furigana: "づま" },
  { id: "A061", name: "ともひこ", furigana: "ひこ" },
  { id: "A062", name: "ケータ", furigana: "けーた" },
  { id: "A066", name: "まさや", furigana: "まさや" },
  { id: "A068", name: "とまっしー", furigana: "とまっしー" },
  { id: "A073", name: "サト", furigana: "さと" },
  { id: "A077", name: "じゅにち", furigana: "じゅにち" },
  { id: "A079", name: "ゆーき", furigana: "ゆーき" },
  { id: "A082", name: "RYUTARO", furigana: "りゅうたろう" },
  { id: "A084", name: "ryo", furigana: "りょう" },
  { id: "A091", name: "ろせお", furigana: "ろせお" },
  { id: "A092", name: "こうへい", furigana: "こうへい" },
  { id: "A093", name: "ORyuんぽす", furigana: "おりゅう" },//band名から変更
  { id: "A099", name: "だみあん", furigana: "だみあん" },
  { id: "A100", name: "しの", furigana: "しの" },
  { id: "A106", name: "けんた(てゃ)", furigana: "けんた" },
  { id: "A107", name: "きよと", furigana: "きよと" },
  { id: "A111", name: "ノブ", furigana: "のぶ" },
  { id: "A113", name: "しゅう", furigana: "しゅう" },
  { id: "A116", name: "けいと", furigana: "けいと" },
  { id: "A118", name: "カツオ(ゆうた)", furigana: "かつお" },
  { id: "A119", name: "まっつん", furigana: "まっつん" },
  { id: "A121", name: "WAKAme", furigana: "わかめ" },
  { id: "A125", name: "しょうえい", furigana: "しょうえい" },
  { id: "A128", name: "Soshi", furigana: "そうし" },
  { id: "A129", name: "りん", furigana: "りん" },
  { id: "A131", name: "キョウジ", furigana: "きょうじ" },
  { id: "A132", name: "たか", furigana: "たか" },
  { id: "A135", name: "ようすけ", furigana: "ようすけ" },
  { id: "A136", name: "かいと", furigana: "かいと" },
  { id: "A139", name: "しゅうへい", furigana: "しゅうへい" },
  { id: "A142", name: "Dani", furigana: "だに" },
  { id: "A144", name: "なおき", furigana: "なおき" },
  { id: "A148", name: "カズマ", furigana: "かずま" },
  { id: "A149", name: "ガク", furigana: "がく" },
  { id: "A150", name: "じろう", furigana: "じろう" },
  { id: "A151", name: "ツバサ", furigana: "つばさ" },
  { id: "A153", name: "しょうご", furigana: "しょうご" },
  { id: "A154", name: "NOAH", furigana: "のあ" },
  { id: "A155", name: "Tomokazu", furigana: "ともかず" },
  { id: "A156", name: "Kazuma", furigana: "かずま" },
  { id: "A157", name: "ゆきや", furigana: "ゆきや" },
  { id: "A158", name: "こうや", furigana: "こうや" },
  { id: "A159", name: "ゆう", furigana: "ゆう" },
  { id: "A165", name: "てつと", furigana: "てつと" },
  { id: "A168", name: "へっしー", furigana: "へっしー" },
  { id: "A169", name: "しじみ", furigana: "しじみ" },
  { id: "A170", name: "Motsu", furigana: "もつ" },
  { id: "A171", name: "しゅーま", furigana: "しゅーま" },
  { id: "A172", name: "けいすけ", furigana: "けいすけ" },
  { id: "A174", name: "あきら", furigana: "あきら" },
  { id: "A175", name: "まこと", furigana: "まこと" },
];

export const getMembers = (...idsOrNames: string[]): Member[] => {
  return idsOrNames.map((idOrName) => {
    // IDで検索
    const byId = members.find((member) => member.id === idOrName);

    if (byId) {
      return byId;
    }

    // 名前で検索
    const byName = members.filter((member) => member.name === idOrName);

    if (byName.length === 1) {
      return byName[0];
    }

    if (byName.length > 1) {
      const ids = byName.map((member) => member.id).join(", ");

      throw new Error(
        `同名のメンバーが複数います: "${idOrName}" (${ids})。管理番号で指定してください。`
      );
    }

    throw new Error(`メンバーが見つかりません: "${idOrName}"`);
  });
};