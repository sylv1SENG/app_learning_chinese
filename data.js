const themes = [
  {
    id: "greetings",
    name: "Les salutations",
    emoji: "👋",
    words: [
      { chinese: "你好", pinyin: "nǐ hǎo", french: "Bonjour" },
      { chinese: "谢谢", pinyin: "xiè xie", french: "Merci" },
      { chinese: "再见", pinyin: "zài jiàn", french: "Au revoir" },
      { chinese: "对不起", pinyin: "duì bu qǐ", french: "Pardon" },
      { chinese: "请", pinyin: "qǐng", french: "S'il vous plaît" },
      { chinese: "是", pinyin: "shì", french: "Oui" },
      { chinese: "不", pinyin: "bù", french: "Non" },
      { chinese: "好", pinyin: "hǎo", french: "Bien" },
      { chinese: "早上好", pinyin: "zǎo shang hǎo", french: "Bonjour (matin)" },
      { chinese: "晚安", pinyin: "wǎn ān", french: "Bonne nuit" }
    ]
  },
  {
    id: "numbers",
    name: "Les nombres",
    emoji: "🔢",
    words: [
      { chinese: "一", pinyin: "yī", french: "Un (1)" },
      { chinese: "二", pinyin: "èr", french: "Deux (2)" },
      { chinese: "三", pinyin: "sān", french: "Trois (3)" },
      { chinese: "四", pinyin: "sì", french: "Quatre (4)" },
      { chinese: "五", pinyin: "wǔ", french: "Cinq (5)" },
      { chinese: "六", pinyin: "liù", french: "Six (6)" },
      { chinese: "七", pinyin: "qī", french: "Sept (7)" },
      { chinese: "八", pinyin: "bā", french: "Huit (8)" },
      { chinese: "九", pinyin: "jiǔ", french: "Neuf (9)" },
      { chinese: "十", pinyin: "shí", french: "Dix (10)" }
    ]
  },
  {
    id: "colors",
    name: "Les couleurs",
    emoji: "🎨",
    words: [
      { chinese: "红", pinyin: "hóng", french: "Rouge" },
      { chinese: "蓝", pinyin: "lán", french: "Bleu" },
      { chinese: "绿", pinyin: "lǜ", french: "Vert" },
      { chinese: "黄", pinyin: "huáng", french: "Jaune" },
      { chinese: "白", pinyin: "bái", french: "Blanc" },
      { chinese: "黑", pinyin: "hēi", french: "Noir" },
      { chinese: "橙", pinyin: "chéng", french: "Orange" },
      { chinese: "粉", pinyin: "fěn", french: "Rose" }
    ]
  },
  {
    id: "family",
    name: "La famille",
    emoji: "👨‍👩‍👧‍👦",
    words: [
      { chinese: "妈妈", pinyin: "māma", french: "Maman" },
      { chinese: "爸爸", pinyin: "bàba", french: "Papa" },
      { chinese: "哥哥", pinyin: "gēge", french: "Grand frère" },
      { chinese: "姐姐", pinyin: "jiějie", french: "Grande sœur" },
      { chinese: "弟弟", pinyin: "dìdi", french: "Petit frère" },
      { chinese: "妹妹", pinyin: "mèimei", french: "Petite sœur" },
      { chinese: "爷爷", pinyin: "yéye", french: "Grand-père paternel" },
      { chinese: "奶奶", pinyin: "nǎinai", french: "Grand-mère paternelle" },
      { chinese: "朋友", pinyin: "péngyou", french: "Ami" },
      { chinese: "老师", pinyin: "lǎoshī", french: "Professeur" }
    ]
  },
  {
    id: "food",
    name: "La nourriture",
    emoji: "🍚",
    words: [
      { chinese: "水", pinyin: "shuǐ", french: "Eau" },
      { chinese: "米饭", pinyin: "mǐfàn", french: "Riz" },
      { chinese: "面", pinyin: "miàn", french: "Nouilles" },
      { chinese: "鸡", pinyin: "jī", french: "Poulet" },
      { chinese: "鱼", pinyin: "yú", french: "Poisson" },
      { chinese: "水果", pinyin: "shuǐguǒ", french: "Fruit" },
      { chinese: "苹果", pinyin: "píngguǒ", french: "Pomme" },
      { chinese: "牛奶", pinyin: "niúnǎi", french: "Lait" },
      { chinese: "茶", pinyin: "chá", french: "Thé" },
      { chinese: "鸡蛋", pinyin: "jīdàn", french: "Œuf" },
      { chinese: "菜", pinyin: "cài", french: "Légume" },
      { chinese: "面包", pinyin: "miànbāo", french: "Pain" }
    ]
  },
  {
    id: "animals",
    name: "Les animaux",
    emoji: "🐼",
    words: [
      { chinese: "猫", pinyin: "māo", french: "Chat" },
      { chinese: "狗", pinyin: "gǒu", french: "Chien" },
      { chinese: "鸟", pinyin: "niǎo", french: "Oiseau" },
      { chinese: "鱼", pinyin: "yú", french: "Poisson" },
      { chinese: "马", pinyin: "mǎ", french: "Cheval" },
      { chinese: "兔子", pinyin: "tùzi", french: "Lapin" },
      { chinese: "猪", pinyin: "zhū", french: "Cochon" },
      { chinese: "牛", pinyin: "niú", french: "Vache" },
      { chinese: "龙", pinyin: "lóng", french: "Dragon" },
      { chinese: "熊猫", pinyin: "xióngmāo", french: "Panda" }
    ]
  },
  {
    id: "body",
    name: "Le corps",
    emoji: "🧍",
    words: [
      { chinese: "头", pinyin: "tóu", french: "Tête" },
      { chinese: "眼睛", pinyin: "yǎnjing", french: "Yeux" },
      { chinese: "耳朵", pinyin: "ěrduo", french: "Oreilles" },
      { chinese: "嘴", pinyin: "zuǐ", french: "Bouche" },
      { chinese: "手", pinyin: "shǒu", french: "Main" },
      { chinese: "脚", pinyin: "jiǎo", french: "Pied" },
      { chinese: "鼻子", pinyin: "bízi", french: "Nez" },
      { chinese: "肚子", pinyin: "dùzi", french: "Ventre" }
    ]
  },
  {
    id: "verbs",
    name: "Les actions",
    emoji: "🏃",
    words: [
      { chinese: "吃", pinyin: "chī", french: "Manger" },
      { chinese: "喝", pinyin: "hē", french: "Boire" },
      { chinese: "看", pinyin: "kàn", french: "Regarder" },
      { chinese: "听", pinyin: "tīng", french: "Écouter" },
      { chinese: "说", pinyin: "shuō", french: "Parler" },
      { chinese: "去", pinyin: "qù", french: "Aller" },
      { chinese: "来", pinyin: "lái", french: "Venir" },
      { chinese: "要", pinyin: "yào", french: "Vouloir" },
      { chinese: "喜欢", pinyin: "xǐhuan", french: "Aimer" },
      { chinese: "玩", pinyin: "wán", french: "Jouer" },
      { chinese: "跑", pinyin: "pǎo", french: "Courir" },
      { chinese: "睡觉", pinyin: "shuìjiào", french: "Dormir" }
    ]
  },
  {
    id: "places",
    name: "Les lieux",
    emoji: "🏠",
    words: [
      { chinese: "家", pinyin: "jiā", french: "Maison" },
      { chinese: "学校", pinyin: "xuéxiào", french: "École" },
      { chinese: "商店", pinyin: "shāngdiàn", french: "Magasin" },
      { chinese: "公园", pinyin: "gōngyuán", french: "Parc" },
      { chinese: "医院", pinyin: "yīyuàn", french: "Hôpital" },
      { chinese: "厕所", pinyin: "cèsuǒ", french: "Toilettes" },
      { chinese: "餐厅", pinyin: "cāntīng", french: "Restaurant" },
      { chinese: "中国", pinyin: "Zhōngguó", french: "Chine" }
    ]
  },
  {
    id: "restaurant",
    name: "Au restaurant",
    emoji: "🍜",
    words: [
      { chinese: "菜单", pinyin: "càidān", french: "Le menu" },
      { chinese: "服务员", pinyin: "fúwùyuán", french: "Serveur / Serveuse" },
      { chinese: "点菜", pinyin: "diǎn cài", french: "Commander (un plat)" },
      { chinese: "我要这个", pinyin: "wǒ yào zhège", french: "Je veux celui-ci" },
      { chinese: "好吃", pinyin: "hǎo chī", french: "Délicieux" },
      { chinese: "不辣", pinyin: "bú là", french: "Pas épicé" },
      { chinese: "辣", pinyin: "là", french: "Épicé / Piquant" },
      { chinese: "筷子", pinyin: "kuàizi", french: "Baguettes" },
      { chinese: "勺子", pinyin: "sháozi", french: "Cuillère" },
      { chinese: "叉子", pinyin: "chāzi", french: "Fourchette" },
      { chinese: "碗", pinyin: "wǎn", french: "Bol" },
      { chinese: "盘子", pinyin: "pánzi", french: "Assiette" },
      { chinese: "杯子", pinyin: "bēizi", french: "Verre / Tasse" },
      { chinese: "买单", pinyin: "mǎi dān", french: "L'addition" },
      { chinese: "多少钱", pinyin: "duōshao qián", french: "Combien ça coûte ?" },
      { chinese: "我饿了", pinyin: "wǒ è le", french: "J'ai faim" },
      { chinese: "我渴了", pinyin: "wǒ kě le", french: "J'ai soif" },
      { chinese: "吃饱了", pinyin: "chī bǎo le", french: "Je suis rassasié" },
      { chinese: "太好吃了", pinyin: "tài hǎo chī le", french: "C'est trop bon !" },
      { chinese: "请给我", pinyin: "qǐng gěi wǒ", french: "Donnez-moi s'il vous plaît" },
      { chinese: "冰水", pinyin: "bīng shuǐ", french: "Eau glacée" },
      { chinese: "热水", pinyin: "rè shuǐ", french: "Eau chaude" },
      { chinese: "汤", pinyin: "tāng", french: "Soupe" },
      { chinese: "饺子", pinyin: "jiǎozi", french: "Raviolis chinois" },
      { chinese: "包子", pinyin: "bāozi", french: "Brioche farcie" },
      { chinese: "炒饭", pinyin: "chǎo fàn", french: "Riz sauté" },
      { chinese: "甜", pinyin: "tián", french: "Sucré" },
      { chinese: "咸", pinyin: "xián", french: "Salé" },
      { chinese: "酸", pinyin: "suān", french: "Acide / Aigre" },
      { chinese: "还要", pinyin: "hái yào", french: "Je veux encore / En plus" }
    ]
  },
  {
    id: "phrases",
    name: "Les phrases utiles",
    emoji: "💬",
    words: [
      { chinese: "我", pinyin: "wǒ", french: "Je / Moi" },
      { chinese: "你", pinyin: "nǐ", french: "Tu / Toi" },
      { chinese: "他/她", pinyin: "tā", french: "Il / Elle" },
      { chinese: "这个", pinyin: "zhège", french: "Ceci" },
      { chinese: "那个", pinyin: "nàge", french: "Cela" },
      { chinese: "什么", pinyin: "shénme", french: "Quoi" },
      { chinese: "多少", pinyin: "duōshao", french: "Combien" },
      { chinese: "在哪里", pinyin: "zài nǎlǐ", french: "Où" },
      { chinese: "大", pinyin: "dà", french: "Grand" },
      { chinese: "小", pinyin: "xiǎo", french: "Petit" },
      { chinese: "很", pinyin: "hěn", french: "Très" },
      { chinese: "和", pinyin: "hé", french: "Et" }
    ]
  }
];
