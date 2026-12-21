import { getAccent, type Accent } from "./accents";
import { getMembers, type Member } from "./members";

export type Performance = {
  id: string;
  title: string;
  genre: string;
  type: "official" | "voluntary";
  instructors: Member[];
  description: string;
  accent: Accent;
  members: Member[];
  cover?: string;
  coverPosition?: string;
};

const STORAGE_BUCKET = "pamphlet-464001.firebasestorage.app";

const getCover = (id: string): string => {
  const path = encodeURIComponent(`2026/performance/${id}.webp`);
  return `https://firebasestorage.googleapis.com/v0/b/${STORAGE_BUCKET}/o/${path}?alt=media`;
};

const performanceData: Performance[] = [
  //official
  {
    id: "M01",
    title: "OVERDRIVE",
    genre: "ALL MIX",
    type: "official",
    instructors: getMembers("友哉"),
    description: "講師陣による",
    accent: getAccent("white"),
    members: getMembers(
      "A005",
      "A008",
      "A014",
      "A016",
      "A020",
      "A029",
      "A041",
      "A045",
      "A046",
      "A050",
      "A057",
      "A073",
      "A077",
      "A079",
      "A082",
      "A084",
      "A099",
      "A100",
      "A118",
      "A151"
    ),
  },
  {
    id: "M02",
    title: "汚姉妹",
    genre: "FREESTYLE",
    type: "voluntary",
    instructors: [],
    description: 
    `酒癖・品性・記憶力に難あり。
    そんな3人が奇跡的に集結した「汚姉妹」。
    普段は酒に飲まれていますが、今日ばかりは音に乗ります。
    日頃の失態を帳消しにするべく、全力でぶちかまします！`,
    accent: getAccent("blue"),
    members: getMembers(
      "A119",
      "A125",
      "A139"
    ),
  },
  {
    id: "M03",
    title: "-HIPHOP-",
    genre: "HIPHOP",
    type: "official",
    instructors: getMembers("友哉", "じゅにち"),
    description: 
    `同い年で真逆な２人の振付師が思い思いのHIPHOPをミックスして作ったナンバーです。20人の練習を重ねてきたメンバー・理論派のともや・感覚派のじゅにちで一緒に作りあげるショーの空気感の移り変わりを楽しんでください！`,
    accent: getAccent("yellow"),
    members: getMembers(
      "A016",
      "A019",
      "A020",
      "A029",
      "A038",
      "A041",
      "A045",
      "A046",
      "A055",
      "A057",
      "A068",
      "A077",
      "A082",
      "A092",
      "A099",
      "A116",
      "A118",
      "A128",
      "A135",
      "A157",
      "A172",
      "A174"
    ),
  },
  {
    id: "M04",
    title: "へるたぁ♡すけるたぁ",
    genre: "爆裂オカマダンス",
    type: "voluntary",
    instructors: [],
    description: 
    `白百合学園をご存知ですか？由緒正しいミッション系の中高一貫教育を行う女子校で、九段下、函館、仙台、湘南、各地に姉妹校があります。白い百合の花言葉は、純潔、無垢、威厳。それから、ハゲ、チビ、デブ。全てを兼ね備えた私たち。お母さん、こんな風に育ててくれてありがとう。どうぞ、私たちの晴れ姿を最後までご堪能くださいませ。`,
    accent: getAccent("pink"),
    members: getMembers(
      "A002",
      "A012",
      "A169"
    ),
  },
  {
    id: "M05",
    title: "BBsp",
    genre: "井戸端会議",
    type: "voluntary",
    instructors: [],
    description: 
    `メンズスペシャル？
    レディーススペシャル？
    いいえ、私たちはババアスペシャル
    
    今日のお夕飯どうしましょう？
    ババスペ見逃した方達を筑前煮にしようかしら`,
    accent: getAccent("pink"),
    members: getMembers(
      "A055",
      "A073",
      "A079",
      "A084",
      "A091",
      "A106",
      "A107",
      "A113",
      "A116",
      "A125",
      "A131",
      "A153",
      "A157",
      "A159"
    ),
  },
  {
    id: "M06",
    title: "御徒町FUNK",
    genre: "OLD SCHOOL",
    type: "voluntary",
    instructors: [],
    description: 
    `新しいものもいいけど、古いものはやっぱりカッコいい。
    古き良きストリートダンスの空気感を、自分たちらしく表現します。
    
    上野と秋葉原のあいだ。アメ横の喧騒と、ちょっとディープな街の空気。
    そんな雑多な御徒町のように、ちょっとクセのあるFUNKをお届けします。`,
    accent: getAccent("green"),
    members: getMembers(
      "A014",
      "A020",
      "A029",
      "A041",
      "A066",
      "A100",
      "A170"
    ),
  },
  {
    id: "M07",
    title: "-FREESTYLE-",
    genre: "FREESTYLE",
    type: "official",
    instructors: getMembers("macotsu_", "だみあん"),
    description: 
    `ち◯ぽを振り回せ！！！`,
    accent: getAccent("orange"),
    members: getMembers(
      "A005",
      "A012",
      "A038",
      "A091",
      "A099",
      "A139",
      "A142",
      "A154",
      "A168",
      "A169",
      "A175"
    ),
  },
  {
    id: "M08",
    title: "🦂Devil Scorpion 2🦂",
    genre: "学園、素人",
    type: "voluntary",
    instructors: [],
    description: 
    `24時間ひとつ屋根の下！男子校のリアルな日常！？
    ー全寮制の学園を舞台に、個性豊かな寮生たちの日常に密着。朝練の風景から消灯後の秘密の語り合いまで、閉ざされた空間だからこそ生ま…`,
    accent: getAccent("white"),
    members: getMembers(
      "A019",
      "A045",
      "A046",
      "A055",
      "A061",
      "A082",
      "A092",
      "A116",
      "A135"
    ),
  },
  {
    id: "M09",
    title: "-WAACK-",
    genre: "WAACK",
    type: "official",
    instructors: getMembers("のぶゆき", "ゆーき", "ゆうと"),
    description: 
    `sooonicナンバー、今年もやります！昨年に引き続き2回目、総勢23人でさらにパワーアップしたナンバーをお届けします。
    腕も絆も、また引っ張って、絡まっては、解いて。涙が出るほど回した、その気持ちの名前はカトリーナ。23人のこれからもを、ずっと。`,
    accent: getAccent("purple"),
    members: getMembers(
      "A014",
      "A025",
      "A041",
      "A044",
      "A062",
      "A073",
      "A079",
      "A093",
      "A100",
      "A106",
      "A107",
      "A119",
      "A125",
      "A131",
      "A132",
      "A136",
      "A151",
      "A153",
      "A156",
      "A157",
      "A158",
      "A159",
      "A165"
    ),
  },
  //2部
  {
    id: "M10",
    title: "THE TRACKS",
    genre: "COPY",
    type: "official",
    instructors: [],
    description: 
    `この曲知ってる？
    このダンス知ってる？
    知ってる曲なら踊らにゃ損損！`,
    accent: getAccent("white"),
    members: getMembers(
      "A002",
      "A008",
      "A020",
      "A025",
      "A029",
      "A038",
      "A041",
      "A045",
      "A055",
      "A061",
      "A062",
      "A066",
      "A091",
      "A100",
      "A106",
      "A111",
      "A113",
      "A118",
      "A121",
      "A129",
      "A131",
      "A139",
      "A148",
      "A153",
      "A154",
      "A156",
      "A157",
      "A158",
      "A165",
      "A170"
    ),
  },
  {
    id: "M11",
    title: "twilight",
    genre: "JAZZHIPHOP",
    type: "voluntary",
    instructors: [],
    description: `星の瞬きと共に消えそうだろ！`,
    accent: getAccent("pink"),
    members: getMembers(
      "A050",
      "A057",
      "A073"
    ),
  },
  {
    id: "M12",
    title: "-HIPHOP JAZZ MIX-",
    genre: "HIPHOP & JAZZ",
    type: "official",
    instructors: getMembers("ぱずる", "ryo"),
    description: 
    `同い年でMBTIまで一緒（!?）な2人が作る、異色のコラボナンバー！
    ぱずるのHiphopとryoのJazz…それぞれのカラーを詰め込んだ、２つのジャンルが共存するショーケース！
    曲ごとにガラッと変わるテイストにも注目です！
    ダンス初挑戦のメンバーも自主練を重ねて頑張ってくれました！
    最後までお楽しみください！`,
    accent: getAccent("orange"),
    members: getMembers(
      "A008",
      "A016",
      "A084",
      "A091",
      "A106",
      "A148",
      "A149",
      "A150",
      "A151",
      "A174"
    ),
  },
  {
    id: "M13",
    title: "Gay moon🌙",
    genre: "FREESTYLE",
    type: "voluntary",
    instructors: [],
    description: `強く、美しく`,
    accent: getAccent("purple"),
    members: getMembers(
      "A045",
      "A061",
      "A100",
      "A118",
      "A119",
      "A132",
      "A139",
      "A155"
    ),
  },
  {
    id: "M14",
    title: "I love Kleiners",
    genre: "LOCK",
    type: "voluntary",
    instructors: [],
    description: 
    `㊗️結成5周年🎉👏
    今回はいつものKleinersらしさに更にアップデートをかけたネタをお届けします！！
    まるでKleinerのようなあらゆるフレーバーのLockスタイルをご堪能ください🍸
    くれぐれも酔いすぎには気をつけて💁
    ※お酒は20歳になってから`,
    accent: getAccent("blue"),
    members: getMembers(
      "A014",
      "A029",
      "A046",
      "A170",
      "A171"
    ),
  },
  {
    id: "M15",
    title: "-JAZZHIPHOP-",
    genre: "JAZZHIPHOP",
    type: "official",
    instructors: getMembers("ゆうへい", "サト"),
    description: "",
    accent: getAccent("pink"),
    members: getMembers(
      "A002",
      "A016",
      "A044",
      "A050",
      "A062",
      "A073",
      "A079",
      "A091",
      "A107",
      "A113",
      "A136",
      "A150",
      "A154",
      "A165"
    ),
  },
  {
    id: "M16",
    title: "鯰んズ",
    genre: "HIPHOP",
    type: "voluntary",
    instructors: [],
    description: 
    `大鯰不在ですが中鯰小鯰フレーバー全開HIPJOPでお送りします！`,
    accent: getAccent("yellow"),
    members: getMembers(
      "A077",
      "A092"
    ),
  },
  {
    id: "M17",
    title: "-LOCK-",
    genre: "LOCK & SOUL",
    type: "official",
    instructors: getMembers("A046", "A118"),
    description: 
    `異なるバックグラウンドを持つ2人の振付師、「カツオ」と「Mizuki」がタッグを組んだスペシャルナンバー！
    海水と淡水が混ざり合う「汽水域」のように2人のスタイルが融合し、そこへ個性あふれる29名のダンサーが集結しました。
    今回はNext Groooveの発表会史上最多となる、圧巻の31名で踊ります！多様な生き物が息づく豊かな水域のごとく、31人全員でひとつの船に乗り込み大海原へ漕ぎ出すように、それぞれの魅力がぶつかり合い、溶け合うステージをお届けします！`,
    accent: getAccent("blue"),
    members: getMembers(
      "A014",
      "A019",
      "A025",
      "A029",
      "A038",
      "A045",
      "A046",
      "A050",
      "A055",
      "A057",
      "A061",
      "A066",
      "A068",
      "A084",
      "A100",
      "A111",
      "A113",
      "A118",
      "A119",
      "A121",
      "A128",
      "A129",
      "A131",
      "A135",
      "A144",
      "A149",
      "A153",
      "A155",
      "A168",
      "A170",
      "A171"
    ),
  },
];

export const performances: Performance[] = performanceData.map((p) => ({
  ...p,
  cover: getCover(p.id),
}));
