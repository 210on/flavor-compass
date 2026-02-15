export interface FlavorParams {
  acidCitric?: number;
  acidStone?: number;
  acidTropical?: number;
  bitterness?: number;
  sweetChoco?: number;
  sweetNutty?: number;
  ferment?: number;
  vegetal?: number;
  body?: number;
  cleanliness?: number;
}

export interface QuestionItem {
  name: string;
  emoji: string;
  params: FlavorParams;
}

export interface Question {
  id: number;
  itemA: QuestionItem;
  itemB: QuestionItem;
  axis: string;
}

export interface Coffee {
  id: string;
  name: string;
  origin: string;
  flag: string;
  region: string;
  roast: string;
  roastLevel: number;
  process: string;
  tags: string[];
  scores: Record<string, number>;
  similarity?: number;
  description: string;
  tastingNotes: string[];
  brewingMethods: string[];
  brewTemp: string;
  brewTime: string;
  mapRegion: 'africa' | 'americas' | 'asia';
}

export const contrastingPairs: Question[] = [
  {
    id: 1,
    itemA: { name: 'レモンシャーベット', emoji: '🍋', params: { acidCitric: 5, bitterness: -4, cleanliness: 3 } },
    itemB: { name: 'カカオ85%チョコ', emoji: '🍫', params: { bitterness: 5, sweetChoco: 4, acidCitric: -4 } },
    axis: 'acid-vs-bitter'
  },
  {
    id: 2,
    itemA: { name: 'グレープフルーツ', emoji: '🍊', params: { acidCitric: 4, bitterness: 1 } },
    itemB: { name: 'ほうじ茶', emoji: '🍵', params: { bitterness: 4, acidCitric: -4, body: 3 } },
    axis: 'acid-vs-bitter'
  },
  {
    id: 3,
    itemA: { name: 'イチゴジャム', emoji: '🍓', params: { acidStone: 5, ferment: 2, sweetNutty: -4 } },
    itemB: { name: 'ミックスナッツ', emoji: '🥜', params: { sweetNutty: 5, body: 3, acidStone: -4 } },
    axis: 'fruit-vs-nut'
  },
  {
    id: 4,
    itemA: { name: '完熟マンゴー', emoji: '🥭', params: { acidTropical: 5, sweetNutty: -4 } },
    itemB: { name: 'ピーナッツバター', emoji: '🥜', params: { sweetNutty: 5, body: 4, acidTropical: -4 } },
    axis: 'fruit-vs-nut'
  },
  {
    id: 5,
    itemA: { name: '桃のコンポート', emoji: '🍑', params: { acidStone: 5, body: 1 } },
    itemB: { name: 'バタートースト', emoji: '🍞', params: { sweetNutty: 4, body: 4, acidStone: -3 } },
    axis: 'fruit-vs-grain'
  },
  {
    id: 6,
    itemA: { name: 'ハイカカオブラウニー', emoji: '🍫', params: { sweetChoco: 5, bitterness: 3, sweetNutty: -4 } },
    itemB: { name: 'アーモンド', emoji: '🥜', params: { sweetNutty: 5, sweetChoco: -3 } },
    axis: 'choco-vs-nut'
  },
  {
    id: 8,
    itemA: { name: '炭酸水', emoji: '💧', params: { cleanliness: 5, ferment: -5 } },
    itemB: { name: 'ブルーチーズ', emoji: '🧀', params: { ferment: 6, cleanliness: -5 } },
    axis: 'clean-vs-funky'
  },
  {
    id: 9,
    itemA: { name: 'アールグレイ', emoji: '☕', params: { acidCitric: 3, cleanliness: 3, ferment: -2 } },
    itemB: { name: '赤ワイン', emoji: '🍷', params: { ferment: 5, body: 4, cleanliness: -3 } },
    axis: 'clean-vs-funky'
  },
  {
    id: 10,
    itemA: { name: 'レモンティー', emoji: '🍋', params: { acidCitric: 4, cleanliness: 4 } },
    itemB: { name: 'ラムレーズン', emoji: '🍇', params: { ferment: 5, sweetChoco: 2, cleanliness: -3 } },
    axis: 'clean-vs-funky'
  },
  {
    id: 11,
    itemA: { name: 'マスカット', emoji: '🍇', params: { acidStone: 4, cleanliness: 3, body: -3 } },
    itemB: { name: '黒糖', emoji: '🟫', params: { sweetChoco: 5, body: 5, bitterness: 2 } },
    axis: 'light-vs-heavy'
  },
  {
    id: 12,
    itemA: { name: '青リンゴ', emoji: '🍏', params: { acidStone: 4, cleanliness: 3 } },
    itemB: { name: 'オリーブオイル', emoji: '🫒', params: { body: 5, vegetal: 3 } },
    axis: 'light-vs-heavy'
  },
  {
    id: 13,
    itemA: { name: 'ライム', emoji: '🟢', params: { acidCitric: 5, bitterness: 1, acidTropical: -3 } },
    itemB: { name: 'パッションフルーツ', emoji: '🍈', params: { acidTropical: 5, acidCitric: -2 } },
    axis: 'citric-vs-tropical'
  },
  {
    id: 14,
    itemA: { name: 'グレープフルーツ', emoji: '🍊', params: { acidCitric: 4, bitterness: 1 } },
    itemB: { name: 'マンゴー', emoji: '🥭', params: { acidTropical: 5 } },
    axis: 'citric-vs-tropical'
  },
  {
    id: 15,
    itemA: { name: 'トマト', emoji: '🍅', params: { vegetal: 4, acidCitric: 1 } },
    itemB: { name: 'イチゴ', emoji: '🍓', params: { acidStone: 4, vegetal: -4 } },
    axis: 'vegetal-vs-fruit'
  },
  {
    id: 16,
    itemA: { name: 'セロリ', emoji: '🥬', params: { vegetal: 5, cleanliness: -3 } },
    itemB: { name: 'オレンジジュース', emoji: '🍊', params: { acidCitric: 4, vegetal: -4 } },
    axis: 'vegetal-vs-fruit'
  },
  {
    id: 17,
    itemA: { name: 'レモネード', emoji: '🍋', params: { acidCitric: 5, bitterness: -4 } },
    itemB: { name: 'ほうじ茶', emoji: '🍵', params: { bitterness: 4, acidCitric: -4 } },
    axis: 'roast-preference'
  },
  {
    id: 18,
    itemA: { name: 'グレープフルーツジュース', emoji: '🍊', params: { acidCitric: 5, body: -3 } },
    itemB: { name: '焼き芋', emoji: '🍠', params: { sweetChoco: 4, body: 4, acidCitric: -3 } },
    axis: 'roast-preference'
  },
  {
    id: 19,
    itemA: { name: 'ヨーグルト', emoji: '🥛', params: { acidCitric: 3, body: 2, cleanliness: 3 } },
    itemB: { name: 'スモークチーズ', emoji: '🧀', params: { bitterness: 4, ferment: 4, cleanliness: -3 } },
    axis: 'clean-vs-complex'
  },
  {
    id: 20,
    itemA: { name: 'ハチミツ', emoji: '🍯', params: { body: 3, cleanliness: 3, ferment: -3 } },
    itemB: { name: 'バルサミコ酢', emoji: '🍶', params: { ferment: 4, acidStone: 3 } },
    axis: 'complex-vs-simple'
  }
];

export const coffeeDatabase: Coffee[] = [
  {
    id: 'panama-geisha-washed',
    name: 'パナマ・ゲイシャ (Washed)',
    origin: 'Panama Boquete',
    flag: '🇵🇦',
    region: '中米 / ボケーテ地区',
    roast: '極浅煎り',
    roastLevel: 1.2,
    process: 'Washed',
    tags: ['#最高峰', '#ジャスミン', '#ベルガモット'],
    description: 'ジャスミンのような高貴な香気。アールグレイを思わせる透明感。コーヒーの概念を塗り替える歴史的一杯。',
    tastingNotes: ['ジャスミン', 'ベルガモット', 'ピーチ', 'アールグレイ'],
    brewingMethods: ['V60', 'ハリオスイッチ'],
    brewTemp: '94°C',
    brewTime: '2:15',
    mapRegion: 'americas',
    scores: { acidCitric: 10, acidStone: 8, acidTropical: 4, bitterness: 1, sweetChoco: 3, sweetNutty: 2, ferment: 2, vegetal: 1, body: 3, cleanliness: 10 }
  },
  {
    id: 'panama-geisha-natural',
    name: 'パナマ・ゲイシャ (Natural)',
    origin: 'Panama Boquete',
    flag: '🇵🇦',
    region: '中米 / ボケーテ地区',
    roast: '浅煎り',
    roastLevel: 2.2,
    process: 'Natural',
    tags: ['#芳醇', '#ストロベリー', '#シャンパン'],
    description: 'ゲイシャ特有のフローラルさに、ナチュラルの完熟ベリー感が融合。長く続く甘い余韻は至福のひととき。',
    tastingNotes: ['ストロベリー', 'パッションフルーツ', 'シャンパン'],
    brewingMethods: ['V60', 'ケメックス'],
    brewTemp: '91°C',
    brewTime: '2:30',
    mapRegion: 'americas',
    scores: { acidCitric: 7, acidStone: 10, acidTropical: 8, bitterness: 2, sweetChoco: 5, sweetNutty: 2, ferment: 7, vegetal: 1, body: 5, cleanliness: 8 }
  },
  {
    id: 'colombia-thermal-shock',
    name: 'コロンビア・サーマルショック',
    origin: 'Colombia Cauca',
    flag: '🇨🇴',
    region: '南米 / カウカ',
    roast: '中浅煎り',
    roastLevel: 3.2,
    process: 'Thermal Shock',
    tags: ['#最先端', '#ピーチ', '#ヨーグルト'],
    description: '精製過程で急激な温度変化（ショック）を与えることで、ピーチや苺の香りを劇的に引き出した驚異のプロセス。',
    tastingNotes: ['ピーチ', 'ヨーグルト', 'ストロベリー'],
    brewingMethods: ['V60', 'エアロプレス'],
    brewTemp: '90°C',
    brewTime: '2:10',
    mapRegion: 'americas',
    scores: { acidCitric: 6, acidStone: 9, acidTropical: 5, bitterness: 3, sweetChoco: 4, sweetNutty: 2, ferment: 8, vegetal: 1, body: 6, cleanliness: 8 }
  },
  {
    id: 'colombia-nitro',
    name: 'コロンビア・ニトロ発酵',
    origin: 'Colombia Huila',
    flag: '🇨🇴',
    region: '南米 / ウィラ',
    roast: '中浅煎り',
    roastLevel: 3.5,
    process: 'Nitro Anaerobic',
    tags: ['#ライチ', '#ローズ', '#衝撃的'],
    description: '窒素を充填した環境での嫌気性発酵。ライチやローズのような、これまでのコーヒーの常識を覆す鮮烈なアロマ。',
    tastingNotes: ['ライチ', 'ローズ', 'パイナップル'],
    brewingMethods: ['V60 (粗挽き)', '水出し'],
    brewTemp: '88°C',
    brewTime: '2:45',
    mapRegion: 'americas',
    scores: { acidCitric: 5, acidStone: 7, acidTropical: 10, bitterness: 3, sweetChoco: 4, sweetNutty: 2, ferment: 10, vegetal: 1, body: 6, cleanliness: 5 }
  },
  {
    id: 'colombia-huila-washed',
    name: 'コロンビア・ウィラ (Washed)',
    origin: 'Colombia Huila',
    flag: '🇨🇴',
    region: '南米 / ウィラ',
    roast: '中煎り',
    roastLevel: 5.5,
    process: 'Washed',
    tags: ['#王道', '#バランス', '#キャラメル'],
    description: '高品質なコロンビアの代名詞。キャラメルのような甘みと、オレンジのような明るい酸味が完璧に調和した、毎日飲める贅沢。',
    tastingNotes: ['オレンジ', 'キャラメル', 'ミルクチョコ'],
    brewingMethods: ['ドリップ', 'フレンチプレス'],
    brewTemp: '90°C',
    brewTime: '2:30',
    mapRegion: 'americas',
    scores: { acidCitric: 7, acidStone: 6, acidTropical: 3, bitterness: 4, sweetChoco: 8, sweetNutty: 6, ferment: 2, vegetal: 2, body: 6, cleanliness: 9 }
  },
  {
    id: 'colombia-mosto-anaerobic',
    name: 'コロンビア・モスト・アナエロビック',
    origin: 'Colombia Quindio',
    flag: '🇨🇴',
    region: '南米 / キンディオ',
    roast: '浅煎り',
    roastLevel: 2.8,
    process: 'Mosto Anaerobic',
    tags: ['#最先端精製', '#複雑', '#ファンキー'],
    description: 'コーヒー果汁（モスト）と共に嫌気発酵させた逸品。ドライフルーツのような濃縮された甘みと、独特の乳酸系の質感が魅力。',
    tastingNotes: ['アプリコット', 'ギリシャヨーグルト', '赤ワイン'],
    brewingMethods: ['V60', 'ハリオスイッチ'],
    brewTemp: '89°C',
    brewTime: '3:15',
    mapRegion: 'americas',
    scores: { acidCitric: 5, acidStone: 8, acidTropical: 8, bitterness: 3, sweetChoco: 5, sweetNutty: 3, ferment: 9, vegetal: 1, body: 7, cleanliness: 6 }
  },
  {
    id: 'yemen-moia-matari',
    name: 'イエメン・モカ・マタリ',
    origin: 'Yemen Bani Mattar',
    flag: '🇾🇪',
    region: '中東 / バニ・マタリ',
    roast: '中深煎り',
    roastLevel: 7.2,
    process: 'Natural',
    tags: ['#伝説', '#ワイン', '#スパイシー'],
    description: '「コーヒーの原種」の一つ。ワインのような芳醇な酸味と、独特なスパイス感が混ざり合う、古来より愛される逸品。',
    tastingNotes: ['赤ワイン', 'スパイス', 'ダークチョコ'],
    brewingMethods: ['ネルドリップ', 'サイフォン'],
    brewTemp: '87°C',
    brewTime: '3:20',
    mapRegion: 'asia',
    scores: { acidCitric: 4, acidStone: 7, acidTropical: 5, bitterness: 6, sweetChoco: 7, sweetNutty: 4, ferment: 8, vegetal: 2, body: 8, cleanliness: 4 }
  },
  {
    id: 'hawaii-kona-extra',
    name: 'ハワイ・コナ (Extra Fancy)',
    origin: 'Hawaii Kona',
    flag: '🇺🇸',
    region: 'オセアニア / コナ地区',
    roast: '中煎り',
    roastLevel: 5.5,
    process: 'Washed',
    tags: ['#希少', '#ハニー', '#マイルド'],
    description: '世界三大コーヒーの一つ。非常にクリーンでマイルド、そしてナッツの香ばしさとハチミツのような甘みが絶妙。',
    tastingNotes: ['ナッツ', 'キャラメル', 'ハチミツ'],
    brewingMethods: ['ペーパードリップ', 'コナコーヒープレス'],
    brewTemp: '89°C',
    brewTime: '2:50',
    mapRegion: 'americas',
    scores: { acidCitric: 5, acidStone: 6, acidTropical: 2, bitterness: 4, sweetChoco: 6, sweetNutty: 10, ferment: 1, vegetal: 2, body: 6, cleanliness: 9 }
  },
  {
    id: 'jamaica-blue-mountain',
    name: 'ジャマイカ・ブルーマウンテン',
    origin: 'Jamaica Blue Mtn.',
    flag: '🇯🇲',
    region: 'カリブ海 / ブルーマウンテン',
    roast: '中煎り',
    roastLevel: 5.0,
    process: 'Washed',
    tags: ['#黄金バランス', '#優雅', '#至福'],
    description: '「コーヒーの王様」。酸味・甘み・苦味のすべてが完璧に調和。繊細かつ優雅な香りが、飲む者を魅了します。',
    tastingNotes: ['ヘーゼルナッツ', 'ミルクチョコ', 'フローラル'],
    brewingMethods: ['サイフォン', 'V60'],
    brewTemp: '90°C',
    brewTime: '3:00',
    mapRegion: 'americas',
    scores: { acidCitric: 5, acidStone: 5, acidTropical: 2, bitterness: 5, sweetChoco: 7, sweetNutty: 7, ferment: 2, vegetal: 3, body: 6, cleanliness: 10 }
  },
  {
    id: 'china-yunnan-yeast',
    name: '中国・雲南 (Yeast Fermented)',
    origin: 'China Yunnan',
    flag: '🇨🇳',
    region: 'アジア / 雲南省',
    roast: '中煎り',
    roastLevel: 4.8,
    process: 'Yeast Inoculated',
    tags: ['#新興', '#発酵美', '#フルーティー'],
    description: '特殊な酵母を加えて発酵させた最新の雲南。ワインやドライフルーツのような、複雑で奥深い甘みが特徴。',
    tastingNotes: ['ドライベリー', 'ワイン', 'シナモン'],
    brewingMethods: ['V60', 'フレンチプレス'],
    brewTemp: '91°C',
    brewTime: '2:40',
    mapRegion: 'asia',
    scores: { acidCitric: 4, acidStone: 8, acidTropical: 5, bitterness: 4, sweetChoco: 6, sweetNutty: 3, ferment: 9, vegetal: 2, body: 7, cleanliness: 6 }
  },
  {
    id: 'myanmar-mandalay-honey',
    name: 'ミャンマー・マンダレー (Honey)',
    origin: 'Myanmar Mandalay',
    flag: '🇲🇲',
    region: 'アジア / マンダレー',
    roast: '中浅煎り',
    roastLevel: 4.0,
    process: 'Honey',
    tags: ['#新星', '#クリーンベリー', '#透明感'],
    description: '「東洋のアジア」と称されるミャンマー。ハニー精製による、透明感のあるベリーの甘みと、繊細なスパイス感が楽しめます。',
    tastingNotes: ['ストロベリーティー', 'レーズン', 'キャラメル'],
    brewingMethods: ['V60', 'エアロプレス'],
    brewTemp: '92°C',
    brewTime: '2:30',
    mapRegion: 'asia',
    scores: { acidCitric: 6, acidStone: 7, acidTropical: 3, bitterness: 3, sweetChoco: 5, sweetNutty: 4, ferment: 4, vegetal: 3, body: 5, cleanliness: 9 }
  },
  {
    id: 'costarica-black-honey',
    name: 'コスタリカ・ブラックハニー',
    origin: 'Costa Rica Tarrazu',
    flag: '🇨🇷',
    region: '中米 / タラズ',
    roast: '中浅煎り',
    roastLevel: 4.2,
    process: 'Black Honey',
    tags: ['#甘さ追求', '#重厚', '#キャラメル'],
    description: 'ミューシレージを100%残して乾燥させるブラックハニー精製。キャラメルのような濃厚な甘みと、重厚なボディ感が特徴。',
    tastingNotes: ['キャラメル', 'メープル', 'レーズン'],
    brewingMethods: ['ネルドリップ', 'エアロプレス'],
    brewTemp: '90°C',
    brewTime: '3:00',
    mapRegion: 'americas',
    scores: { acidCitric: 4, acidStone: 7, acidTropical: 4, bitterness: 4, sweetChoco: 8, sweetNutty: 5, ferment: 5, vegetal: 2, body: 8, cleanliness: 7 }
  },
  {
    id: 'vietnam-fine-robusta',
    name: 'ベトナム・ファインロブスタ',
    origin: 'Vietnam Pleiku',
    flag: '🇻🇳',
    region: 'アジア / プレイク',
    roast: '深煎り',
    roastLevel: 9.0,
    process: 'Natural',
    tags: ['#ロブスタ再定義', '#麦麦しい', '#高カフェイン'],
    description: '従来のロブスタのイメージを覆す高品質な「ファインロブスタ」。麦芽のような香ばしさと、圧倒的なパンチ力。',
    tastingNotes: ['麦芽', 'ダークカカオ', 'トースト'],
    brewingMethods: ['フィン (ベトナム式)', 'エスプレッソ'],
    brewTemp: '95°C',
    brewTime: '4:00',
    mapRegion: 'asia',
    scores: { acidCitric: 1, acidStone: 2, acidTropical: 1, bitterness: 10, sweetChoco: 6, sweetNutty: 8, ferment: 3, vegetal: 5, body: 10, cleanliness: 3 }
  },
  {
    id: 'india-monsooned',
    name: 'インド・モンスーン・マラバール',
    origin: 'India Malabar',
    flag: '🇮🇳',
    region: 'アジア / マラバール海岸',
    roast: '深煎り',
    roastLevel: 8.8,
    process: 'Monsooned',
    tags: ['#黄金', '#熟成', '#独特'],
    description: '季節風（モンスーン）にさらして熟成させた豆。酸味はほとんどなく、独特な木やキノコのような、落ち着いた香りが特徴。',
    tastingNotes: ['スパイス', 'タバコ', 'ウッディ'],
    brewingMethods: ['ネルドリップ', 'エスプレッソ'],
    brewTemp: '84°C',
    brewTime: '3:30',
    mapRegion: 'asia',
    scores: { acidCitric: 1, acidStone: 1, acidTropical: 1, bitterness: 9, sweetChoco: 5, sweetNutty: 6, ferment: 7, vegetal: 8, body: 9, cleanliness: 2 }
  },
  {
    id: 'papua-new-guinea-sigri',
    name: 'パプアニューギニア・シグリ',
    origin: 'PNG Wahgi Valley',
    flag: '🇵🇬',
    region: 'アジア / ワーギバレー',
    roast: '中煎り',
    roastLevel: 5.8,
    process: 'Washed',
    tags: ['#複雑', '#ハーブ', '#エキゾチック'],
    description: 'ブルーマウンテンの苗木がルーツ。非常にクリーンでありながら、アジアの豆らしいハーブ感と、チョコレートの甘みが複雑に重なります。',
    tastingNotes: ['ハーブ', 'ミルクチョコ', 'メロン'],
    brewingMethods: ['V60', 'サイフォン'],
    brewTemp: '91°C',
    brewTime: '2:45',
    mapRegion: 'asia',
    scores: { acidCitric: 5, acidStone: 6, acidTropical: 4, bitterness: 5, sweetChoco: 7, sweetNutty: 5, ferment: 3, vegetal: 6, body: 6, cleanliness: 9 }
  },
  {
    id: 'peru-cajamarca',
    name: 'ペルー・カハマルカ',
    origin: 'Peru Cajamarca',
    flag: '🇵🇪',
    region: '南米 / カハマルカ',
    roast: '中煎り',
    roastLevel: 5.2,
    process: 'Washed',
    tags: ['#マイルド', '#チョコレート', '#バニラ'],
    description: '非常にバランスが良く、誰にでも愛される味わい。ミルクチョコレートのような甘みと、バニラの香りがふんわり漂います。',
    tastingNotes: ['ミルクチョコ', 'バニラ', '青リンゴ'],
    brewingMethods: ['V60', 'フレンチプレス'],
    brewTemp: '89°C',
    brewTime: '2:40',
    mapRegion: 'americas',
    scores: { acidCitric: 5, acidStone: 6, acidTropical: 2, bitterness: 4, sweetChoco: 9, sweetNutty: 7, ferment: 1, vegetal: 3, body: 6, cleanliness: 8 }
  },
  {
    id: 'eth-yirgacheffe',
    name: 'エチオピア・イルガチェフェ',
    origin: 'Ethiopia Yirg.',
    flag: '🇪🇹',
    region: '東アフリカ / イルガチェフェ',
    roast: '極浅煎り',
    roastLevel: 1.8,
    process: 'Washed',
    tags: ['#レモンティー', '#フローラル', '#究極の酸'],
    description: '「紅茶のようなコーヒー」の代表。レモンのような爽やかな酸味と、ジャスミンのようなフローラルなアロマ。',
    tastingNotes: ['レモン', 'ジャスミン', 'ブラックティー'],
    brewingMethods: ['V60', 'エアロプレス'],
    brewTemp: '93°C',
    brewTime: '2:20',
    mapRegion: 'africa',
    scores: { acidCitric: 10, acidStone: 6, acidTropical: 3, bitterness: 2, sweetChoco: 2, sweetNutty: 2, ferment: 2, vegetal: 3, body: 3, cleanliness: 10 }
  },
  {
    id: 'eth-natural-sidamo',
    name: 'エチオピア・シダモ (Natural)',
    origin: 'Ethiopia Sidamo',
    flag: '🇪🇹',
    region: '東アフリカ / シダモ',
    roast: '浅煎り',
    roastLevel: 2.5,
    process: 'Natural',
    tags: ['#フルーツボム', '#ベリー', '#甘美'],
    description: 'ナチュラルの最高傑作。溢れるようなストロベリーやブルーベリーの香りと、熟した果実の甘みが口一杯に広がります。',
    tastingNotes: ['ストロベリー', 'ブルーベリー', 'ダークチョコ'],
    brewingMethods: ['V60', 'ケメックス'],
    brewTemp: '91°C',
    brewTime: '2:30',
    mapRegion: 'africa',
    scores: { acidCitric: 6, acidStone: 10, acidTropical: 6, bitterness: 2, sweetChoco: 6, sweetNutty: 2, ferment: 6, vegetal: 1, body: 5, cleanliness: 8 }
  },
  {
    id: 'eth-anaerobic-guji',
    name: 'エチオピア・アナエロビック',
    origin: 'Ethiopia Guji',
    flag: '🇪🇹',
    region: '東アフリカ / グジ地区',
    roast: '浅煎り',
    roastLevel: 2.2,
    process: 'Anaerobic Natural',
    tags: ['#ストロベリー', '#ファンキー', '#濃厚'],
    description: '嫌気性発酵が生む濃密な香り。ストロベリージャムのような果実味と、芳醇な発酵感がたまらない。',
    tastingNotes: ['ストロベリー', 'ブルーベリー', 'クリーム'],
    brewingMethods: ['V60', 'ハリオスイッチ'],
    brewTemp: '91°C',
    brewTime: '3:00',
    mapRegion: 'africa',
    scores: { acidCitric: 6, acidStone: 10, acidTropical: 7, bitterness: 2, sweetChoco: 5, sweetNutty: 2, ferment: 9, vegetal: 1, body: 6, cleanliness: 5 }
  },
  {
    id: 'kenya-aa-washed',
    name: 'ケニア・AA (Washed)',
    origin: 'Kenya Nyeri',
    flag: '🇰🇪',
    region: '東アフリカ / ニエリ',
    roast: '中浅煎り',
    roastLevel: 4.0,
    process: 'Washed',
    tags: ['#カシス', '#ジューシー', '#力強い'],
    description: '世界一の品質とも謳われるケニアのトップ。カシスやトマトを思わせるジューシーな酸味と、どっしりしたボディ感。',
    tastingNotes: ['カシス', 'トマト', 'グレープフルーツ'],
    brewingMethods: ['V60', 'ネルドリップ'],
    brewTemp: '92°C',
    brewTime: '2:30',
    mapRegion: 'africa',
    scores: { acidCitric: 9, acidStone: 8, acidTropical: 5, bitterness: 4, sweetChoco: 4, sweetNutty: 3, ferment: 3, vegetal: 4, body: 8, cleanliness: 8 }
  },
  {
    id: 'kenya-natural-rare',
    name: 'ケニア・ニエリ (Natural)',
    origin: 'Kenya Nyeri',
    flag: '🇰🇪',
    region: '東アフリカ / ニエリ',
    roast: '中煎り',
    roastLevel: 4.8,
    process: 'Natural',
    tags: ['#激レア', '#濃厚ベリー', '#衝撃的甘さ'],
    description: 'ケニアでは非常に珍しいナチュラル精製。元来の鮮烈な酸味に、ナチュラルの濃厚なベリー感が重なり、衝撃的な味わいに。',
    tastingNotes: ['カシスジャム', 'プルーン', 'ダークモラセス'],
    brewingMethods: ['エアロプレス', 'ネルドリップ'],
    brewTemp: '90°C',
    brewTime: '2:50',
    mapRegion: 'africa',
    scores: { acidCitric: 8, acidStone: 9, acidTropical: 6, bitterness: 5, sweetChoco: 6, sweetNutty: 2, ferment: 7, vegetal: 2, body: 9, cleanliness: 6 }
  },
  {
    id: 'tanzania-kilimanjaro',
    name: 'タンザニア・キリマンジャロ',
    origin: 'Tanzania Moshi',
    flag: '🇹🇿',
    region: '東アフリカ / モシ',
    roast: '中深煎り',
    roastLevel: 6.8,
    process: 'Washed',
    tags: ['#キレ', '#ワイン', '#野性的'],
    description: '野性味溢れる酸味と力強さが特徴。中深煎りにすることで、ワインのようなコクと、キレのある後味が生まれます。',
    tastingNotes: ['白ワイン', 'グレープ', 'カカオ'],
    brewingMethods: ['V60', 'サイフォン'],
    brewTemp: '88°C',
    brewTime: '2:40',
    mapRegion: 'africa',
    scores: { acidCitric: 7, acidStone: 7, acidTropical: 3, bitterness: 6, sweetChoco: 6, sweetNutty: 5, ferment: 4, vegetal: 4, body: 7, cleanliness: 8 }
  },
  {
    id: 'rwanda-copacaki',
    name: 'ルワンダ・ガケンケ',
    origin: 'Rwanda Gakenke',
    flag: '🇷🇼',
    region: '東アフリカ / ガケンケ郡',
    roast: '中浅煎り',
    roastLevel: 3.8,
    process: 'Washed',
    tags: ['#オレンジ', '#ティーライク', '#爽やか'],
    description: '「千の丘の国」ルワンダ。オレンジのような酸味と、紅茶のような軽やかで繊細な味わいが魅力。',
    tastingNotes: ['オレンジ', '紅茶', 'ブラウンシュガー'],
    brewingMethods: ['V60', 'カリタウェーブ'],
    brewTemp: '92°C',
    brewTime: '2:20',
    mapRegion: 'africa',
    scores: { acidCitric: 8, acidStone: 6, acidTropical: 2, bitterness: 3, sweetChoco: 4, sweetNutty: 3, ferment: 2, vegetal: 3, body: 4, cleanliness: 9 }
  },
  {
    id: 'burundi-kayanza',
    name: 'ブルンジ・カヤンザ',
    origin: 'Burundi Kayanza',
    flag: '🇧🇮',
    region: '東アフリカ / カヤンザ',
    roast: '中煎り',
    roastLevel: 5.5,
    process: 'Natural',
    tags: ['#ワイルド', '#ベリー', '#力強い'],
    description: '野性的で力強いフレーバー。ナチュラルのこの豆は、溢れるようなベリーの果実味と、厚みのあるボディ。',
    tastingNotes: ['カシス', 'チョコ', 'ワイン'],
    brewingMethods: ['フレンチプレス', 'V60'],
    brewTemp: '90°C',
    brewTime: '3:30',
    mapRegion: 'africa',
    scores: { acidCitric: 6, acidStone: 9, acidTropical: 4, bitterness: 5, sweetChoco: 6, sweetNutty: 3, ferment: 6, vegetal: 2, body: 8, cleanliness: 7 }
  },
  {
    id: 'bolivia-caranavi',
    name: 'ボリビア・カラナヴィ',
    origin: 'Bolivia Caranavi',
    flag: '🇧🇴',
    region: '南米 / カラナヴィ',
    roast: '中煎り',
    roastLevel: 5.2,
    process: 'Washed',
    tags: ['#上品', '#シルキー', '#ナッティ'],
    description: '高地の涼しさが生む、究極の透明感。ナッツの香ばしさとキャラメルの甘みが心地よく抜けます。',
    tastingNotes: ['ピーカンナッツ', 'キャラメル', 'フローラル'],
    brewingMethods: ['ペーパードリップ', 'サイフォン'],
    brewTemp: '89°C',
    brewTime: '2:30',
    mapRegion: 'americas',
    scores: { acidCitric: 6, acidStone: 7, acidTropical: 2, bitterness: 4, sweetChoco: 6, sweetNutty: 9, ferment: 2, vegetal: 2, body: 5, cleanliness: 9 }
  },
  {
    id: 'nicaragua-maragogype',
    name: 'ニカラグア・マラゴジッペ',
    origin: 'Nicaragua Jinotega',
    flag: '🇳🇮',
    region: '中米 / ヒノテガ',
    roast: '中浅煎り',
    roastLevel: 3.5,
    process: 'Washed',
    tags: ['#巨大豆', '#フローラル', '#マイルド'],
    description: '「エレファントビーン」と呼ばれる巨大な豆。見た目の迫力とは裏腹に、非常に繊細でマイルド、フローラルな香りが特徴の上品なコーヒー。',
    tastingNotes: ['ホワイトフローラル', 'ピーナッツ', 'アップル'],
    brewingMethods: ['V60', 'ケメックス'],
    brewTemp: '91°C',
    brewTime: '2:20',
    mapRegion: 'americas',
    scores: { acidCitric: 6, acidStone: 8, acidTropical: 2, bitterness: 3, sweetChoco: 4, sweetNutty: 8, ferment: 1, vegetal: 3, body: 4, cleanliness: 9 }
  },
  {
    id: 'mexico-chiapas-decaf',
    name: 'メキシコ・デカフェ',
    origin: 'Mexico Chiapas',
    flag: '🇲🇽',
    region: '中米 / チアパス州',
    roast: '中深煎り',
    roastLevel: 7.5,
    process: 'Mountain Water',
    tags: ['#カフェインレス', '#マイルド', '#チョコ'],
    description: 'デカフェであることを忘れるコク。マウンテンウォータープロセスにより、豆本来の甘みが損なわれず残っています。',
    tastingNotes: ['ミルクチョコ', 'アーモンド', 'マイルド'],
    brewingMethods: ['ドリップ', 'カフェオレ'],
    brewTemp: '86°C',
    brewTime: '3:15',
    mapRegion: 'americas',
    scores: { acidCitric: 2, acidStone: 3, acidTropical: 1, bitterness: 6, sweetChoco: 8, sweetNutty: 8, ferment: 2, vegetal: 3, body: 7, cleanliness: 7 }
  },
  {
    id: 'brazil-cerrado-natural',
    name: 'ブラジル・セラード',
    origin: 'Brazil Cerrado',
    flag: '🇧🇷',
    region: '南米 / セラード',
    roast: '中深煎り',
    roastLevel: 6.5,
    process: 'Natural',
    tags: ['#王道', '#ナッツ', '#安心感'],
    description: 'ブラジルらしいナッツの香ばしさとチョコの甘み。酸味が控えめで非常にマイルドな、飽きのこない味わい。',
    tastingNotes: ['ナッツ', 'チョコ', 'キャラメル'],
    brewingMethods: ['ドリップ', 'フレンチプレス'],
    brewTemp: '88°C',
    brewTime: '2:40',
    mapRegion: 'americas',
    scores: { acidCitric: 2, acidStone: 3, acidTropical: 2, bitterness: 5, sweetChoco: 8, sweetNutty: 9, ferment: 3, vegetal: 2, body: 6, cleanliness: 7 }
  },
  {
    id: 'indonesia-mandheling-fp',
    name: 'インドネシア・マンデリン',
    origin: 'Indonesia Sumatra',
    flag: '🇮🇩',
    region: 'アジア / スマトラ島',
    roast: '深煎り',
    roastLevel: 8.5,
    process: 'Giling Basah',
    tags: ['#力強い', '#ハーブ', '#重厚'],
    description: '「ギリン・バサ」が生む大地のような香りと圧倒的なコク。ハーブのような複雑な余韻が愛好家を離しません。',
    tastingNotes: ['ハーブ', 'スパイス', 'ダークカカオ'],
    brewingMethods: ['ネルドリップ', 'エスプレッソ'],
    brewTemp: '85°C',
    brewTime: '3:30',
    mapRegion: 'asia',
    scores: { acidCitric: 1, acidStone: 2, acidTropical: 1, bitterness: 9, sweetChoco: 7, sweetNutty: 4, ferment: 5, vegetal: 8, body: 10, cleanliness: 4 }
  },
  {
    id: 'guatemala-antigua-p',
    name: 'グアテマラ・アンティグア',
    origin: 'Guatemala Antigua',
    flag: '🇬🇹',
    region: '中米 / アンティグア',
    roast: '中深煎り',
    roastLevel: 7.0,
    process: 'Washed',
    tags: ['#スモーキー', '#華やか', '#チョコ'],
    description: '火山灰土壌が育む上品な酸味とチョコの甘み。ほんのりスモーキーな香りが気品のあるバランスを生みます。',
    tastingNotes: ['チョコ', 'リンゴ', 'スモーキー'],
    brewingMethods: ['V60', 'サイフォン'],
    brewTemp: '89°C',
    brewTime: '2:45',
    mapRegion: 'americas',
    scores: { acidCitric: 5, acidStone: 6, acidTropical: 2, bitterness: 6, sweetChoco: 8, sweetNutty: 6, ferment: 2, vegetal: 4, body: 7, cleanliness: 8 }
  },
  {
    id: 'el-salvador-pacamara',
    name: 'エルサルバドル・パカマラ',
    origin: 'El Salvador Santa Ana',
    flag: '🇸🇻',
    region: '中米 / サンタ・アナ',
    roast: '中浅煎り',
    roastLevel: 4.0,
    process: 'Natural',
    tags: ['#パカマラ', '#トロピカル', '#フルボディ'],
    description: '巨大な豆のサイズ。トロピカルフルーツの濃厚な果実味に、ほんのりとスパイシーな余韻が重なります。',
    tastingNotes: ['マンゴー', 'シナモン', 'アプリコット'],
    brewingMethods: ['V60', 'ネルドリップ'],
    brewTemp: '91°C',
    brewTime: '2:40',
    mapRegion: 'americas',
    scores: { acidCitric: 4, acidStone: 8, acidTropical: 9, bitterness: 4, sweetChoco: 5, sweetNutty: 3, ferment: 6, vegetal: 3, body: 8, cleanliness: 6 }
  },
  {
    id: 'ecuador-sidra-p',
    name: 'エクアドル・シドラ',
    origin: 'Ecuador Pichincha',
    flag: '🇪🇨',
    region: '南米 / ピチンチャ',
    roast: '浅煎り',
    roastLevel: 2.0,
    process: 'Washed',
    tags: ['#シドラ', '#アップル', '#シルキー'],
    description: '希少品種。リンゴのような爽快な酸味と、シルキーな質感。一度飲んだら忘れられない気品。',
    tastingNotes: ['青リンゴ', 'フローラル', 'メープル'],
    brewingMethods: ['エアロプレス', 'V60'],
    brewTemp: '92°C',
    brewTime: '2:00',
    mapRegion: 'americas',
    scores: { acidCitric: 8, acidStone: 9, acidTropical: 3, bitterness: 2, sweetChoco: 4, sweetNutty: 3, ferment: 3, vegetal: 2, body: 5, cleanliness: 9 }
  },
  {
    id: 'indonesia-bali-shintamani',
    name: 'バリ・シンタマニ',
    origin: 'Indonesia Bali',
    flag: '🇮🇩',
    region: 'アジア / バリ島',
    roast: '中煎り',
    roastLevel: 5.8,
    process: 'Natural',
    tags: ['#バリ', '#ビターオレンジ', '#チョコ'],
    description: 'バリ島の高地で育まれた豆。ビターオレンジのようなほろ苦さと、カカオの豊かな風味が調和。',
    tastingNotes: ['オレンジ', 'カカオ', 'ナッツ'],
    brewingMethods: ['V60', 'フレンチプレス'],
    brewTemp: '89°C',
    brewTime: '3:00',
    mapRegion: 'asia',
    scores: { acidCitric: 4, acidStone: 6, acidTropical: 3, bitterness: 5, sweetChoco: 8, sweetNutty: 6, ferment: 4, vegetal: 3, body: 7, cleanliness: 8 }
  }
];

export const analyzingTexts = [
  'あなたの味覚データを解析中...',
  '酸味と苦味の黄金比を算出しています...',
  '産地の気候・土壌データを照合中...',
  '最適な焙煎度をシミュレーションしています...',
  '発酵系フレーバーの許容度を測定中...',
  'あなたの運命の羅針盤が指し示す先は...',
  '極上のコーヒー体験を準備しています...'
];
