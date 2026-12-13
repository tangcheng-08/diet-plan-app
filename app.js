const CYCLE_EPOCH = new Date(2024, 0, 1);
const STORAGE = {
  shoppingProgress: "diet-mobile-shopping-progress-v1",
  logs: "diet-mobile-logs-v1",
  installDismissed: "diet-mobile-install-dismissed-v1",
  members: "diet-mobile-members-v1",
  training: "diet-mobile-training-v1",
  outsideMeals: "diet-mobile-outside-meals-v1",
  feedback: "diet-mobile-dish-feedback-v1",
  trackingStart: "diet-mobile-tracking-start-v1",
  dailyNotes: "diet-mobile-daily-notes-v1",
  goals: "diet-mobile-goals-v1",
  avatars: "diet-mobile-avatars-v1",
  profileDetails: "diet-mobile-profile-details-v1",
  themes: "diet-mobile-themes-v1",
  periodRecords: "diet-mobile-period-records-v1",
  trainingHistory: "diet-mobile-training-history-v1",
  emergency: "diet-mobile-emergency-v1",
  currentUser: "diet-mobile-current-user-v1",
  accounts: "diet-local-accounts-v1",
  session: "diet-local-session-v1"
};

const DEFAULT_MEMBERS = { a: "我", b: "女朋友" };
const DEFAULT_PROFILE_DETAILS = {
  a: { sex: "male", age: 29, height: 179 },
  b: { sex: "female", age: 25, height: 162 }
};

const feedbackOptions = [
  { value: "like", label: "喜欢" },
  { value: "okay", label: "一般" },
  { value: "toomuch", label: "太麻烦" },
  { value: "dislike", label: "不太想吃" }
];

const goalOptions = [
  { id: "weight", name: "体重管理", icon: "◎", description: "按起始日期、起始体重、目标日期和目标体重观察长期趋势。" }
];

const deviationReasonOptions = [
  { value: "usage_low", label: "用量估算不足" },
  { value: "usage_high", label: "用量估算过多" },
  { value: "shortage", label: "临时缺货" },
  { value: "substitution", label: "主动替换" },
  { value: "outside", label: "外餐较多" },
  { value: "inventory", label: "家中已有库存" },
  { value: "other", label: "其他" }
];

const simpleAlternatives = {
  breakfast: {
    title: "简化早餐：牛奶燕麦 + 鸡蛋 + 水果",
    items: [
      "燕麦片 50 g / 35 g，纯牛奶 300 ml / 250 ml",
      "水煮蛋：大份 2 个，小份 1 个",
      "香蕉或苹果一份"
    ]
  },
  lunch: {
    title: "10 分钟午餐：鱼排或鸡腿 + 冷冻蔬菜 + 杂粮饭",
    items: [
      "冷冻鱼排或去皮鸡腿肉按原菜单份量加热",
      "冷冻蔬菜蒸熟，拌少量油和醋",
      "提前分装杂粮饭 200 g / 150 g"
    ]
  },
  dinner: {
    title: "简化晚餐：番茄鸡蛋豆腐汤 + 玉米或红薯",
    items: [
      "西红柿、豆腐和鸡蛋煮成一锅汤",
      "冷冻蔬菜或现有叶菜直接加入",
      "玉米或蒸红薯作为主食"
    ]
  },
  snack: {
    title: "简化加餐：酸奶 + 水果",
    items: ["无糖原味酸奶 200 g / 150 g", "当季水果一份"]
  }
};

const mealCalorieEstimates = {
  1: { breakfast: { a: 420, b: 280 }, lunch: { a: 630, b: 420 }, dinner: { a: 570, b: 380 }, snack: { a: 180, b: 120 } },
  2: { breakfast: { a: 390, b: 260 }, lunch: { a: 570, b: 380 }, dinner: { a: 510, b: 340 }, snack: { a: 170, b: 110 } },
  3: { breakfast: { a: 370, b: 250 }, lunch: { a: 570, b: 380 }, dinner: { a: 540, b: 360 }, snack: { a: 180, b: 120 } },
  4: { breakfast: { a: 410, b: 270 }, lunch: { a: 540, b: 360 }, dinner: { a: 540, b: 360 }, snack: { a: 170, b: 110 } },
  5: { breakfast: { a: 360, b: 240 }, lunch: { a: 570, b: 380 }, dinner: { a: 540, b: 360 }, snack: { a: 170, b: 110 } },
  6: { breakfast: { a: 410, b: 270 }, lunch: { a: 630, b: 420 }, dinner: { a: 450, b: 300 }, snack: { a: 180, b: 120 } },
  7: { breakfast: { a: 370, b: 250 }, lunch: { a: 570, b: 380 }, dinner: { a: 540, b: 360 }, snack: { a: 170, b: 110 } }
};

const menus = [
  {
    day: 1,
    weekday: "星期一",
    short: "周一",
    breakfast: {
      title: "牛奶燕麦 + 水煮蛋",
      items: [
        "燕麦 60 g / 40 g，纯牛奶 300 ml / 250 ml",
        "水煮蛋：大份 2 个，小份 1 个",
        "香蕉每人 1 根，核桃 10 g / 8 g"
      ]
    },
    lunch: {
      title: "空气炸锅蒜香鸡腿 + 混合饭",
      items: [
        "去皮鸡腿肉共 400 g，用蒜末、黑胡椒、辣椒粉和柠檬调味",
        "糙米加白米混合饭共约 350 g 熟重",
        "西兰花 300 g、胡萝卜 100 g 蒸熟，拌约 8 g 油和少量醋"
      ]
    },
    dinner: {
      title: "清蒸鱼 + 番茄豆腐汤",
      items: [
        "白身鱼共 350 g，少量盐和黑胡椒调味，蒸熟后挤柠檬汁",
        "北豆腐 350 g、西红柿 300 g、蘑菇 150 g，少油煮汤",
        "蒸红薯共 350 g"
      ]
    },
    snack: {
      title: "酸奶水果",
      items: ["无糖原味酸奶 200 g / 150 g", "葡萄 150 g / 100 g"]
    },
    prep: [
      "鸡腿可提前一晚腌好",
      "混合饭多煮一份，冷藏用于第 2 天",
      "红薯和鸡蛋可以同锅蒸"
    ],
    swaps: [
      "葡萄换成苹果或橙子",
      "鲈鱼换成冷冻鱼排",
      "北豆腐换成嫩豆腐"
    ]
  },
  {
    day: 2,
    weekday: "星期二",
    short: "周二",
    breakfast: {
      title: "酸奶燕麦杯",
      items: [
        "原味酸奶 200 g / 150 g，燕麦片 30 g / 20 g",
        "草莓或蓝莓 150 g / 100 g",
        "水煮蛋每人 1 个，杏仁 10 g / 8 g，无糖豆浆 200 ml / 150 ml"
      ]
    },
    lunch: {
      title: "彩椒洋葱炒牛肉 + 混合饭",
      items: [
        "瘦牛肉共 300 g，彩椒 250 g、洋葱 100 g",
        "整道菜用油约 8 g，黑胡椒和少量盐调味",
        "混合饭约 350 g 熟重，配生菜黄瓜 300 g"
      ]
    },
    dinner: {
      title: "虾仁豆腐菌菇汤",
      items: [
        "虾 300 g、嫩豆腐 300 g、蘑菇 200 g、西红柿 200 g",
        "蒸玉米 2 根，两人分食",
        "蒜炒菠菜或油麦菜 300 g，用油约 5 g"
      ]
    },
    snack: {
      title: "梨和牛奶",
      items: ["梨 1 个，两人可分食", "纯牛奶 200 ml / 150 ml"]
    },
    prep: [
      "冷冻虾仁提前放冷藏解冻",
      "牛肉切片后腌 10 分钟即可",
      "玉米可和米饭一起提前蒸好"
    ],
    swaps: [
      "菠菜换成小白菜或卷心菜",
      "梨换成苹果",
      "虾换成冷冻虾仁"
    ]
  },
  {
    day: 3,
    weekday: "星期三",
    short: "周三",
    breakfast: {
      title: "蒸红薯 + 牛奶",
      items: [
        "蒸红薯共 400 g",
        "水煮蛋：大份 2 个，小份 1 个",
        "纯牛奶 300 ml / 250 ml，猕猴桃每人 1 个"
      ]
    },
    lunch: {
      title: "鸡胸肉炒蘑菇荞麦面",
      items: [
        "鸡胸肉共 300 g，蘑菇 250 g、卷心菜 300 g",
        "蒜末、辣椒粉和少量醋调味，用油约 8 g",
        "荞麦面：大份约 100 g 干重，小份约 60 g"
      ]
    },
    dinner: {
      title: "清蒸鳕鱼 + 糙米饭",
      items: [
        "鳕鱼或罗非鱼共 350 g，用葱、黑胡椒和柠檬调味",
        "蒸菜花 200 g、胡萝卜 200 g",
        "糙米加白米饭共约 300 g 熟重"
      ]
    },
    snack: {
      title: "酸奶香蕉",
      items: ["无糖原味酸奶 200 g / 150 g", "香蕉 1 根，两人按食量分配"]
    },
    prep: [
      "荞麦面与炒菜分开煮，避免吸油过多",
      "第 4 天豆浆可提前准备或直接购买"
    ],
    swaps: [
      "鸡胸肉换成去皮鸡腿肉",
      "荞麦面换成米饭或普通面条",
      "鳕鱼换成鲈鱼或冷冻鱼排"
    ]
  },
  {
    day: 4,
    weekday: "星期四",
    short: "周四",
    breakfast: {
      title: "豆浆燕麦 + 水煮蛋",
      items: [
        "无糖豆浆共 500 ml，燕麦片 50 g / 35 g",
        "芝麻 8 g / 6 g，水煮蛋：大份 2 个，小份 1 个",
        "香蕉 1 根，两人分食"
      ]
    },
    lunch: {
      title: "猪里脊炒彩椒洋葱",
      items: [
        "猪里脊共 300 g，彩椒 200 g、洋葱 150 g",
        "蒜末、黑胡椒和少量盐调味，用油约 8 g",
        "混合饭约 350 g 熟重，配清炒西葫芦 300 g"
      ]
    },
    dinner: {
      title: "番茄鸡蛋豆腐 + 毛豆玉米",
      items: [
        "西红柿 400 g、北豆腐 350 g、鸡蛋共 3 个，用油约 6 g",
        "蒸毛豆 200 g，玉米 2 根",
        "糙米饭约 250 g 熟重"
      ]
    },
    snack: {
      title: "橙子和核桃",
      items: ["橙子 1–2 个", "核桃 10 g / 8 g"]
    },
    prep: [
      "豆腐直接蒸或薄油煎，减少吸附油脂",
      "毛豆选择冷冻无调味产品"
    ],
    swaps: [
      "猪里脊换成瘦牛肉",
      "西葫芦换成黄瓜或菜花",
      "玉米换成红薯"
    ]
  },
  {
    day: 5,
    weekday: "星期五",
    short: "周五",
    breakfast: {
      title: "玉米牛奶 + 水煮蛋",
      items: [
        "蒸玉米 2 根，两人分食",
        "水煮蛋：大份 2 个，小份 1 个",
        "纯牛奶 300 ml / 250 ml，苹果每人 1 个或共食 1 个大苹果"
      ]
    },
    lunch: {
      title: "番茄土豆炖牛肉",
      items: [
        "瘦牛肉共 300 g，西红柿 400 g、土豆 300 g",
        "蒜末、少量盐和醋炖至软烂，用油约 7 g",
        "糙米饭约 250 g 熟重，配清炒卷心菜 300 g"
      ]
    },
    dinner: {
      title: "空气炸锅鱼排 + 蒸蔬菜",
      items: [
        "鱼排共 350 g，用黑胡椒、辣椒粉和柠檬调味",
        "西兰花 250 g、菜花 200 g 蒸熟",
        "蒸红薯共 350 g"
      ]
    },
    snack: {
      title: "豆浆橙子",
      items: ["无糖豆浆 250 ml / 200 ml", "橙子 1 个"]
    },
    prep: [
      "牛肉炖菜可多留 1 份，用于第 6 天午餐",
      "第 6 天鸡腿可提前用蒜末和黑胡椒腌制"
    ],
    swaps: [
      "牛肉换成猪里脊",
      "土豆换成玉米或红薯",
      "空气炸锅鱼排换成蒸鱼"
    ]
  },
  {
    day: 6,
    weekday: "星期六",
    short: "周六",
    breakfast: {
      title: "牛奶燕麦 + 梨",
      items: [
        "燕麦片 60 g / 40 g，纯牛奶 300 ml / 250 ml",
        "水煮蛋：大份 2 个，小份 1 个",
        "梨共 1 个，无糖花生酱或芝麻酱 10 g / 8 g"
      ]
    },
    lunch: {
      title: "空气炸锅鸡腿 + 双椒西葫芦",
      items: [
        "去皮鸡腿肉共 400 g，用蒜末、黑胡椒、孜然和少量辣椒粉调味",
        "混合饭约 350 g 熟重",
        "西葫芦 250 g、彩椒 250 g，用油约 8 g"
      ]
    },
    dinner: {
      title: "豆腐蛋花菌菇汤 + 毛豆",
      items: [
        "北豆腐 350 g、蘑菇 200 g、鸡蛋 2 个、西红柿 200 g",
        "蒸毛豆 250 g，蒜炒菠菜或小白菜 300 g",
        "糙米饭约 200 g 熟重，饥饿时按个人需要增加"
      ]
    },
    snack: {
      title: "酸奶莓果",
      items: ["无糖原味酸奶 200 g / 150 g", "草莓或蓝莓 150 g / 100 g"]
    },
    prep: [
      "鸡腿烤好后直接分盘",
      "剩余蔬菜优先做成蒸菜或汤"
    ],
    swaps: [
      "鸡腿换成鸡胸肉",
      "西葫芦换成卷心菜",
      "毛豆换成豆腐或豆干"
    ]
  },
  {
    day: 7,
    weekday: "星期日",
    short: "周日",
    breakfast: {
      title: "豆浆玉米 + 水煮蛋",
      items: [
        "无糖豆浆共 500 ml",
        "蒸玉米 2 根，两人分食",
        "水煮蛋：大份 2 个，小份 1 个，猕猴桃每人 1 个"
      ]
    },
    lunch: {
      title: "猪里脊炒卷心菜",
      items: [
        "猪里脊共 300 g，卷心菜 400 g",
        "蒜末、黑胡椒和少量醋调味，用油约 8 g",
        "混合饭约 350 g 熟重，配黄瓜西红柿 300 g"
      ]
    },
    dinner: {
      title: "鱼蒸豆腐 + 蒸土豆",
      items: [
        "白身鱼 300 g、北豆腐 300 g、彩椒 150 g、胡萝卜 200 g",
        "蒸土豆共 400 g",
        "饭后按需要选择苹果或梨"
      ]
    },
    snack: {
      title: "牛奶香蕉",
      items: ["纯牛奶 200 ml / 150 ml", "香蕉 1 根，两人按食量分配"]
    },
    prep: [
      "晚餐适合清空本周剩余蔬菜，但不要加入过多油和蚝油",
      "留 20 分钟复盘本周最愿意重复的 3 道菜"
    ],
    swaps: [
      "猪里脊换成鸡胸肉或瘦牛肉",
      "白身鱼换成冷冻鱼排",
      "土豆换成糙米饭或红薯"
    ]
  }
];

const shoppingGroups = [
  {
    title: "肉、鱼、虾、蛋和豆制品",
    items: [
      { id: "eggs", name: "鸡蛋", target: 30, unit: "个", substitutes: ["鸭蛋", "鹌鹑蛋"] },
      { id: "chicken-thigh", name: "去皮鸡腿肉", target: 800, unit: "g", substitutes: ["鸡胸肉", "鱼排"] },
      { id: "chicken-breast", name: "鸡胸肉", target: 350, unit: "g", substitutes: ["去皮鸡腿肉", "鱼排"] },
      { id: "beef", name: "瘦牛肉", target: 650, unit: "g", substitutes: ["猪里脊", "鸡腿肉"] },
      { id: "pork", name: "猪里脊", target: 650, unit: "g", substitutes: ["瘦牛肉", "鸡腿肉"] },
      { id: "fish", name: "白身鱼或冷冻鱼排", target: 1400, unit: "g", substitutes: ["虾仁", "鸡胸肉"] },
      { id: "shrimp", name: "虾或冷冻虾仁", target: 350, unit: "g", substitutes: ["鱼排", "鸡胸肉"] },
      { id: "tofu", name: "北豆腐或嫩豆腐", target: 1500, unit: "g", substitutes: ["豆干", "冷冻毛豆"] },
      { id: "soy-milk", name: "无糖豆浆", target: 2, unit: "L", substitutes: ["纯牛奶"] },
      { id: "edamame", name: "冷冻毛豆", target: 500, unit: "g", substitutes: ["豆腐", "豆干"] }
    ]
  },
  {
    title: "奶类",
    items: [
      { id: "milk", name: "纯牛奶", target: 3, unit: "L", substitutes: ["无糖豆浆"] },
      { id: "yogurt", name: "无糖原味酸奶", target: 1.5, unit: "kg", substitutes: ["纯牛奶"] }
    ]
  },
  {
    title: "主食和杂粮",
    items: [
      { id: "mixed-rice", name: "糙米或杂粮米", target: 1, unit: "kg", substitutes: ["白米"] },
      { id: "white-rice", name: "白米", target: 1, unit: "kg", substitutes: ["糙米"] },
      { id: "oats", name: "燕麦片", target: 500, unit: "g", substitutes: ["即食燕麦"] },
      { id: "soba", name: "荞麦面", target: 350, unit: "g", substitutes: ["普通面条"] },
      { id: "sweet-potato", name: "红薯", target: 1.5, unit: "kg", substitutes: ["土豆"] },
      { id: "potato", name: "土豆", target: 1, unit: "kg", substitutes: ["红薯"] },
      { id: "corn", name: "玉米", target: 8, unit: "根", substitutes: ["红薯"] }
    ]
  },
  {
    title: "蔬菜",
    items: [
      { id: "broccoli", name: "西兰花", target: 800, unit: "g", substitutes: ["菜花", "芥蓝"] },
      { id: "cauliflower", name: "菜花", target: 1, unit: "个", substitutes: ["西兰花"] },
      { id: "leafy-greens", name: "菠菜、油麦菜或小白菜", target: 700, unit: "g", substitutes: ["生菜", "卷心菜"] },
      { id: "lettuce", name: "生菜", target: 1, unit: "棵", substitutes: ["小白菜"] },
      { id: "cabbage", name: "卷心菜或紫甘蓝", target: 1, unit: "kg", substitutes: ["娃娃菜"] },
      { id: "tomato", name: "西红柿", target: 1.3, unit: "kg", substitutes: ["彩椒"] },
      { id: "pepper", name: "彩椒", target: 800, unit: "g", substitutes: ["黄瓜", "西葫芦"] },
      { id: "cucumber", name: "黄瓜", target: 4, unit: "根", substitutes: ["西葫芦"] },
      { id: "zucchini", name: "西葫芦", target: 2, unit: "个", substitutes: ["黄瓜"] },
      { id: "carrot", name: "胡萝卜", target: 700, unit: "g", substitutes: ["南瓜"] },
      { id: "onion", name: "洋葱", target: 4, unit: "个", substitutes: ["大葱"] },
      { id: "mushroom", name: "蘑菇、香菇或金针菇", target: 700, unit: "g", substitutes: ["杏鲍菇"] }
    ]
  },
  {
    title: "水果",
    items: [
      { id: "banana", name: "香蕉", target: 8, unit: "根", substitutes: ["苹果"] },
      { id: "apple", name: "苹果", target: 4, unit: "个", substitutes: ["梨"] },
      { id: "orange", name: "橙子或橘子", target: 6, unit: "个", substitutes: ["猕猴桃"] },
      { id: "kiwi", name: "猕猴桃", target: 4, unit: "个", substitutes: ["橙子"] },
      { id: "pear", name: "梨", target: 3, unit: "个", substitutes: ["苹果"] },
      { id: "berries", name: "草莓或蓝莓", target: 400, unit: "g", substitutes: ["葡萄"] },
      { id: "grapes", name: "葡萄", target: 500, unit: "g", substitutes: ["草莓"] }
    ]
  },
  {
    title: "坚果、种子和油",
    items: [
      { id: "walnut", name: "核桃", target: 200, unit: "g", substitutes: ["杏仁"] },
      { id: "almond", name: "杏仁", target: 150, unit: "g", substitutes: ["花生"] },
      { id: "sesame", name: "芝麻", target: 50, unit: "g", substitutes: ["亚麻籽"] },
      { id: "nut-butter", name: "无糖花生酱或芝麻酱", target: 1, unit: "瓶", substitutes: ["芝麻酱"] },
      { id: "cooking-oil", name: "橄榄油、菜籽油或花生油", target: 500, unit: "ml", substitutes: ["玉米油"] }
    ]
  },
  {
    title: "调味品",
    items: [
      { id: "garlic", name: "大蒜", target: 1, unit: "份", substitutes: ["蒜粉"] },
      { id: "scallion", name: "葱", target: 1, unit: "份", substitutes: ["洋葱"] },
      { id: "chili", name: "辣椒", target: 1, unit: "份", substitutes: ["辣椒粉"] },
      { id: "pepper-spice", name: "黑胡椒或白胡椒", target: 1, unit: "瓶", substitutes: ["混合胡椒"] },
      { id: "spice-mix", name: "孜然、咖喱粉或辣椒粉", target: 1, unit: "份", substitutes: ["其他无盐香料"] },
      { id: "vinegar", name: "醋", target: 1, unit: "瓶", substitutes: ["柠檬汁"] },
      { id: "lemon", name: "柠檬", target: 4, unit: "个", substitutes: ["醋"] },
      { id: "oyster-sauce", name: "蚝油", target: 1, unit: "瓶", substitutes: ["低钠酱油"] },
      { id: "salt", name: "盐", target: 1, unit: "袋", substitutes: ["低钠盐"] }
    ]
  },
  {
    title: "省时备用",
    items: [
      { id: "frozen-veg", name: "冷冻蔬菜", target: 2, unit: "袋", substitutes: ["新鲜混合蔬菜"] },
      { id: "instant-oats", name: "即食燕麦", target: 1, unit: "袋", substitutes: ["普通燕麦"] }
    ]
  }
];

const phases = [
  {
    number: "01",
    name: "本周执行",
    period: "持续进行",
    description: "按当周菜单吃饭，并记录训练、外餐和菜品反馈。"
  },
  {
    number: "02",
    name: "每周复盘",
    period: "每周一次",
    description: "回看执行情况，只调整最影响执行的 1–2 个问题。"
  },
  {
    number: "03",
    name: "长期优化",
    period: "每 4 周一次",
    description: "结合体重趋势、腰围、精力、睡眠和训练表现持续优化。"
  }
];

let selectedMenuIndex = 0;
let currentScreen = "home";
let logs = loadArray(STORAGE.logs);
let shoppingProgress = loadObject(STORAGE.shoppingProgress);
let outsideMeals = loadArray(STORAGE.outsideMeals);
let dishFeedback = loadObject(STORAGE.feedback);
let members = loadMembers();
let trainingRecords = loadObject(STORAGE.training);
let dailyNotes = loadObject(STORAGE.dailyNotes);
let goals = loadObject(STORAGE.goals);
let avatars = loadObject(STORAGE.avatars);
let profileDetails = loadObject(STORAGE.profileDetails);
let themes = loadObject(STORAGE.themes);
let periodRecords = loadArray(STORAGE.periodRecords);
let trainingHistory = loadArray(STORAGE.trainingHistory);
let emergencyNotices = loadArray(STORAGE.emergency);
let accounts = loadArray(STORAGE.accounts);
let currentAccount = getSessionAccount();
let currentUserId = currentAccount?.memberId || "a";
let historyVisible = false;
let resetShoppingArmed = false;
let resetTimer;
let toastTimer;
let deferredInstallPrompt = null;
let emergencyEditSourceId = null;
let goalDrafts = {};

function parseLocalDate(iso) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function startOfToday() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function isoToday() {
  const date = startOfToday();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function dayDifference(from, to) {
  return Math.floor((to.getTime() - from.getTime()) / 86400000);
}

function getCurrentWeekIndex() {
  const today = startOfToday();
  const dayFromMonday = (today.getDay() + 6) % 7;
  const monday = addDays(today, -dayFromMonday);
  return Math.floor(dayDifference(CYCLE_EPOCH, monday) / 7);
}

function getCurrentWeekDayIndex() {
  const today = startOfToday();
  return (today.getDay() + 6) % 7;
}

function addDays(date, days) {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + days);
  return copy;
}

function toIsoDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getWeekStartDate(weekIndex = getCurrentWeekIndex()) {
  return addDays(CYCLE_EPOCH, weekIndex * 7);
}

function getWeekEndDate(weekIndex = getCurrentWeekIndex()) {
  return addDays(getWeekStartDate(weekIndex), 6);
}

function getPlanningDateIso() {
  return isoToday();
}

function ensureTrackingStart() {
  try {
    const stored = window.localStorage.getItem(STORAGE.trackingStart);
    if (stored) return stored;
    const today = isoToday();
    window.localStorage.setItem(STORAGE.trackingStart, today);
    return today;
  } catch {
    return isoToday();
  }
}

function getTrackedDurationDays() {
  const start = parseLocalDate(ensureTrackingStart());
  return Math.max(1, dayDifference(start, startOfToday()) + 1);
}

function getYesterdayProgress() {
  const yesterday = toIsoDate(addDays(startOfToday(), -1));
  const entries = logs.filter(
    (entry) => entry.date === yesterday && entry.personId === currentUserId
  );
  if (entries.length === 0) return "未记录";

  const completed = new Set();
  entries.forEach((entry) => {
    entry.meals
      .filter((meal) => ["早餐", "午餐", "晚餐"].includes(meal))
      .forEach((meal) => completed.add(meal));
  });
  return `${Math.min(3, completed.size)} / 3 餐`;
}

function loadArray(key) {
  try {
    const value = JSON.parse(window.localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function loadObject(key) {
  try {
    const value = JSON.parse(window.localStorage.getItem(key) || "{}");
    return value && typeof value === "object" && !Array.isArray(value) ? value : {};
  } catch {
    return {};
  }
}

function loadMembers() {
  const stored = loadObject(STORAGE.members);
  return {
    a: String(stored.a || DEFAULT_MEMBERS.a).trim().slice(0, 12) || DEFAULT_MEMBERS.a,
    b: String(stored.b || DEFAULT_MEMBERS.b).trim().slice(0, 12) || DEFAULT_MEMBERS.b
  };
}

function getSessionAccount() {
  try {
    const sessionId = window.localStorage.getItem(STORAGE.session);
    return accounts.find((account) => account.id === sessionId) || null;
  } catch {
    return null;
  }
}

function saveAccounts() {
  saveArray(STORAGE.accounts, accounts);
}

function randomSalt() {
  if (!window.crypto?.getRandomValues) {
    return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }
  const values = new Uint32Array(4);
  crypto.getRandomValues(values);
  return Array.from(values, (value) => value.toString(16)).join("");
}

async function hashLocalPassword(password, salt) {
  const source = `${salt}:${password}`;
  if (window.crypto?.subtle) {
    const bytes = new TextEncoder().encode(source);
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
  }
  let hash = 2166136261;
  for (let index = 0; index < source.length; index += 1) {
    hash ^= source.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return `fallback-${(hash >>> 0).toString(16)}`;
}

function showAuthScreen(message = "") {
  document.querySelector("#appShell").hidden = true;
  document.querySelector("#authScreen").hidden = false;
  document.querySelector("#authMessage").textContent = message;
  const hasAccounts = accounts.length > 0;
  document.querySelector("#showRegister").hidden = false;
  setAuthMode(hasAccounts ? "login" : "register");
}

function showAppScreen() {
  document.querySelector("#authScreen").hidden = true;
  document.querySelector("#appShell").hidden = false;
}

function setAuthMode(mode) {
  const loginMode = mode === "login";
  document.querySelector("#showLogin").classList.toggle("active", loginMode);
  document.querySelector("#showRegister").classList.toggle("active", !loginMode);
  document.querySelector("#loginForm").hidden = !loginMode;
  document.querySelector("#registerForm").hidden = loginMode;
}

async function registerAccount(event) {
  event.preventDefault();
  if (accounts.length >= 2) {
    document.querySelector("#authMessage").textContent = "当前设备已有两个账号";
    return;
  }
  const data = new FormData(event.currentTarget);
  const username = String(data.get("username") || "").trim();
  const displayName = String(data.get("displayName") || "").trim().slice(0, 12);
  const password = String(data.get("password") || "");
  const age = Number(data.get("age"));
  const height = Number(data.get("height"));
  if (!username || !displayName || !age || !height || password.length < 6) {
    document.querySelector("#authMessage").textContent = "请完整填写账号、身体资料和至少 6 位密码";
    return;
  }
  if (accounts.some((account) => account.username.toLowerCase() === username.toLowerCase())) {
    document.querySelector("#authMessage").textContent = "用户名已存在";
    return;
  }
  const memberId = ["a", "b"].find(
    (id) => !accounts.some((account) => account.memberId === id)
  );
  if (!memberId) {
    document.querySelector("#authMessage").textContent = "两个成员账号均已创建";
    return;
  }
  const salt = randomSalt();
  const account = {
    id: `account-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    memberId,
    username,
    displayName,
    salt,
    passwordHash: await hashLocalPassword(password, salt),
    createdAt: Date.now()
  };
  accounts.push(account);
  saveAccounts();
  members[memberId] = displayName;
  saveObject(STORAGE.members, members);
  profileDetails[memberId] = {
    sex: data.get("sex") === "female" ? "female" : "male",
    age,
    height
  };
  saveObject(STORAGE.profileDetails, profileDetails);
  loginAccount(account);
  event.currentTarget.reset();
}

async function loginAccountByForm(event) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const username = String(data.get("username") || "").trim();
  const password = String(data.get("password") || "");
  const account = accounts.find((item) => item.username.toLowerCase() === username.toLowerCase());
  if (!account) {
    document.querySelector("#authMessage").textContent = "用户名或密码错误";
    return;
  }
  const passwordHash = await hashLocalPassword(password, account.salt);
  if (passwordHash !== account.passwordHash) {
    document.querySelector("#authMessage").textContent = "用户名或密码错误";
    return;
  }
  loginAccount(account);
  event.currentTarget.reset();
}

function loginAccount(account) {
  currentAccount = account;
  currentUserId = account.memberId;
  try {
    window.localStorage.setItem(STORAGE.session, account.id);
    window.localStorage.setItem(STORAGE.currentUser, currentUserId);
  } catch {
    // The current session still works until the page is closed.
  }
  document.querySelector("#authMessage").textContent = "";
  showAppScreen();
  renderAllForCurrentUser();
}

function logoutAccount() {
  try {
    window.localStorage.removeItem(STORAGE.session);
  } catch {
    // Ignore storage restrictions.
  }
  currentAccount = null;
  showAuthScreen("已退出登录");
}

function renderAllForCurrentUser() {
  selectedMenuIndex = getCurrentWeekDayIndex();
  renderToday();
  renderMenu();
  renderShopping();
  updateTopStatus();
  renderTraining();
  renderOutsideMeals();
  renderStats();
  renderMyPage();
  renderActiveEmergency();
  document.querySelector("#accountInfo").textContent =
    currentAccount ? `账号：@${currentAccount.username}` : "";
}

function saveArray(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    window.cloudPersistState?.(key, value);
  } catch {
    showToast("当前浏览器不允许本地保存");
  }
}

function saveObject(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    window.cloudPersistState?.(key, value);
  } catch {
    showToast("当前浏览器不允许本地保存");
  }
}

function formatDateLong(date) {
  return new Intl.DateTimeFormat("zh-CN", {
    month: "long",
    day: "numeric",
    weekday: "long"
  }).format(date);
}

function formatDateShort(iso) {
  const date = parseLocalDate(iso);
  return new Intl.DateTimeFormat("zh-CN", {
    month: "numeric",
    day: "numeric"
  }).format(date);
}

function getMemberName(memberId) {
  return members[memberId] || DEFAULT_MEMBERS[memberId] || "成员";
}

function getMenuItemId(menuDay, mealKey) {
  return `dish-${menuDay}-${mealKey}`;
}

function resolveMeal(menu, mealKey, weekIndex) {
  const menuItemId = getMenuItemId(menu.day, mealKey);
  const feedback = dishFeedback[currentUserId]?.[menuItemId];
  const needsSimplification = feedback === "toomuch" || feedback === "dislike";
  const sourceMeal = menu[mealKey];
  const calorieEstimate = mealCalorieEstimates[menu.day]?.[mealKey] || { a: 0, b: 0 };

  if (!needsSimplification) {
    return {
      ...sourceMeal,
      menuItemId,
      feedback,
      simplified: false,
      calories: calorieEstimate.a + calorieEstimate.b,
      caloriesByMember: { ...calorieEstimate }
    };
  }

  return {
    ...simpleAlternatives[mealKey],
    menuItemId,
    feedback,
    simplified: true,
    originalTitle: sourceMeal.title,
    weekLabel: `第 ${weekIndex + 1} 周`,
    calories: Math.round((calorieEstimate.a + calorieEstimate.b) * 0.9),
    caloriesByMember: {
      a: Math.round(calorieEstimate.a * 0.9),
      b: Math.round(calorieEstimate.b * 0.9)
    }
  };
}

function getMealCalorieText(meal) {
  const caloriesByMember = meal.caloriesByMember || {
    a: Math.round((meal.calories || 0) * 0.6),
    b: Math.round((meal.calories || 0) * 0.4)
  };
  return `${getMemberName("a")} 约 ${caloriesByMember.a} kcal · ${getMemberName("b")} 约 ${caloriesByMember.b} kcal（估算）`;
}

function getWeekMenu(dayIndex, weekIndex = getCurrentWeekIndex()) {
  const weekStart = getWeekStartDate(weekIndex);
  const date = addDays(weekStart, dayIndex);
  const orderOffset = (weekIndex * 2) % menus.length;
  const baseMenu = menus[(dayIndex + orderOffset) % menus.length];
  const weekday = new Intl.DateTimeFormat("zh-CN", { weekday: "long" }).format(date);
  const short = new Intl.DateTimeFormat("zh-CN", { weekday: "short" }).format(date);
  const mealKeys = ["breakfast", "lunch", "dinner", "snack"];
  const resolvedMeals = {};

  mealKeys.forEach((key) => {
    resolvedMeals[key] = resolveMeal(baseMenu, key, weekIndex);
  });

  return {
    ...baseMenu,
    date: toIsoDate(date),
    weekday,
    short,
    weekIndex,
    dayIndex,
    meals: resolvedMeals
  };
}

function getWeekOutsideMeals(weekIndex = getCurrentWeekIndex()) {
  const start = toIsoDate(getWeekStartDate(weekIndex));
  const end = toIsoDate(getWeekEndDate(weekIndex));
  return outsideMeals
    .filter((entry) => entry.date >= start && entry.date <= end)
    .sort((a, b) => `${a.date}-${a.meal}`.localeCompare(`${b.date}-${b.meal}`));
}

function getOutsideMealsFor(date, meal) {
  return outsideMeals.filter((entry) => entry.date === date && entry.meal === meal);
}

function getTrainingFor(date, memberId) {
  const record = trainingRecords[date]?.[memberId] || {};
  return {
    strength: Boolean(record.strength),
    cardio: Boolean(record.cardio)
  };
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("visible");
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 2200);
}

function renderMemberNames() {
  document.querySelector("#trainingCurrentUser").innerHTML =
    `${getAvatarMarkup(currentUserId)} <span>当前使用者：<strong>${escapeHtml(getMemberName(currentUserId))}</strong></span>`;

  document.querySelector("#emergencySender").value = currentUserId;
  document.querySelector("#emergencySenderDisplay").innerHTML =
    `${getAvatarMarkup(currentUserId)} <strong>${escapeHtml(getMemberName(currentUserId))}</strong>`;

}

function applyMemberNames(memberAValue, memberBValue) {
  const memberA = String(memberAValue || "").trim().slice(0, 12);
  const memberB = String(memberBValue || "").trim().slice(0, 12);
  if (!memberA || !memberB) {
    showToast("两个成员名称都不能为空");
    return false;
  }

  members = { a: memberA, b: memberB };
  saveObject(STORAGE.members, members);
  accounts.forEach((account) => {
    account.displayName =
      account.memberId === "a" ? memberA : account.memberId === "b" ? memberB : account.displayName;
    if (currentAccount?.id === account.id) currentAccount = account;
  });
  saveAccounts();
  renderMemberNames();
  renderTraining();
  renderOutsideMeals();
  renderToday();
  renderMenu();
  renderMyPage();
  renderStats();
  renderActiveEmergency();
  showToast("成员名称已更新");
  return true;
}

function getTrainingAdvice(memberId, training) {
  const memberName = getMemberName(memberId);
  const isStrength = training.strength;
  const isCardio = training.cardio;
  const now = new Date();
  const minutes = now.getHours() * 60 + now.getMinutes();
  const strengthAmount = memberId === "a" ? "100–150 g 熟主食" : "50–100 g 熟主食";

  if (!isStrength && !isCardio) {
    return `${memberName}明天没有训练计划，按休息日执行，不安排额外加餐。`;
  }

  if (isStrength && isCardio) {
    return `${memberName}明天力量和有氧都训练：只安排一次训练加餐，约 ${strengthAmount}，不要重复加两份。`;
  }

  if (isStrength) {
    if (minutes < 8 * 60) {
      return `${memberName}明天的力量训练建议增加 ${strengthAmount}，可作为训练后加餐或并入主餐。`;
    }
    return `${memberName}明天力量训练：建议增加 ${strengthAmount}，并保证训练前后有正常主食。`;
  }

  return `${memberName}明天有氧训练：正常三餐并补水；超过约 60 分钟或出汗明显时，再加一份水果或少量主食。`;
}

function getMealPersonPortion(mealKey, memberId, mealTitle) {
  const isPlantProtein =
    /豆腐/.test(mealTitle) && !/鸡|牛|猪|鱼|虾/.test(mealTitle);
  const portionMap = {
    breakfast: {
      a: "主食约 60 g、奶或豆浆 300 ml、鸡蛋 2 个、水果 1 份、坚果 10 g",
      b: "主食约 40 g、奶或豆浆 250 ml、鸡蛋 1 个、水果 1 份、坚果 8 g"
    },
    lunch: {
      a: isPlantProtein
        ? "豆腐 250–300 g、熟主食 200 g、蔬菜 250 g"
        : "肉鱼虾 170–200 g、熟主食 200 g、蔬菜 250 g",
      b: isPlantProtein
        ? "豆腐 180–220 g、熟主食 150 g、蔬菜 200 g"
        : "肉鱼虾 120–150 g、熟主食 150 g、蔬菜 200 g"
    },
    dinner: {
      a: isPlantProtein
        ? "豆腐 230–280 g、熟主食 180–200 g、蔬菜 250 g"
        : "肉鱼虾 160–200 g、熟主食 180–200 g、蔬菜 250 g",
      b: isPlantProtein
        ? "豆腐 170–210 g、熟主食 130–150 g、蔬菜 200 g"
        : "肉鱼虾 110–140 g、熟主食 130–150 g、蔬菜 200 g"
    },
    snack: {
      a: "奶或酸奶约 200 g/ml、水果约 150 g",
      b: "奶或酸奶约 150 g/ml、水果约 100 g"
    }
  };

  return portionMap[mealKey][memberId];
}

function renderTraining() {
  renderMemberNames();
  const planningDate = toIsoDate(addDays(startOfToday(), 1));
  const training = getTrainingFor(planningDate, currentUserId);

  document.querySelectorAll("[data-training-type]").forEach((button) => {
    const type = button.dataset.trainingType;
    const active =
      type === "rest"
        ? !training.strength && !training.cardio
        : Boolean(training[type]);
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  document.querySelector("#trainingAdvice").textContent = getTrainingAdvice(
    currentUserId,
    training
  );
  document.querySelector("#trainingSummary").innerHTML = ["a", "b"]
    .map((memberId) => {
      const memberTraining = getTrainingFor(planningDate, memberId);
      const labels = [
        memberTraining.strength ? "力量" : "",
        memberTraining.cardio ? "有氧" : ""
      ].filter(Boolean);
      return `<p>${getAvatarMarkup(memberId)}<strong>${escapeHtml(getMemberName(memberId))}</strong><span>${labels.length ? labels.join(" + ") : "休息"}</span></p>`;
    })
    .join("");
  updateMenuTrainingAdjustment();
}

function setTrainingType(type) {
  const planningDate = toIsoDate(addDays(startOfToday(), 1));
  const existing = getTrainingFor(planningDate, currentUserId);
  let next;

  if (type === "rest") {
    next = { strength: false, cardio: false };
  } else {
    next = {
      strength: type === "strength" ? !existing.strength : existing.strength,
      cardio: type === "cardio" ? !existing.cardio : existing.cardio
    };
  }

  trainingRecords[planningDate] ||= {};
  trainingRecords[planningDate][currentUserId] = next;
  saveObject(STORAGE.training, trainingRecords);
  renderTraining();
  renderToday();
  renderMenu();
  renderStats();
  showToast(`${getMemberName(currentUserId)}的明日训练安排已更新`);
}

function updateMenuTrainingAdjustment() {
  const adjustment = document.querySelector("#menuTrainingAdjustment");
  const selectedMenu = getWeekMenu(selectedMenuIndex);
  const planningDate = toIsoDate(addDays(startOfToday(), 1));
  if (selectedMenu.date !== planningDate) {
    adjustment.hidden = true;
    return;
  }

  const training = getTrainingFor(planningDate, currentUserId);
  if (!training.strength && !training.cardio) {
    adjustment.hidden = true;
    return;
  }

  const types = [training.strength ? "力量" : "", training.cardio ? "有氧" : ""]
    .filter(Boolean)
    .join(" + ");
  adjustment.innerHTML = `
    <strong>${escapeHtml(getMemberName(currentUserId))}明日：${types}</strong>
    <p>${escapeHtml(getTrainingAdvice(currentUserId, training))}</p>
  `;
  adjustment.hidden = false;
}

function renderOutsideMeals() {
  const weekEntries = getWeekOutsideMeals().filter(
    (entry) => entry.memberId === currentUserId
  );
  document.querySelector("#outsideWeekCount").textContent = `${weekEntries.length} 次`;
  const list = document.querySelector("#outsideMealList");

  if (weekEntries.length === 0) {
    list.innerHTML = `<div class="outside-empty">本周还没有外餐计划。提前安排社交或工作餐，菜单会自动标记对应餐次。</div>`;
    return;
  }

  list.innerHTML = weekEntries
    .slice(0, 4)
    .map(
      (entry) => `
        <article class="outside-item ${entry.completed ? "completed" : ""}">
          <div class="outside-item-copy">
            <strong>${escapeHtml(formatDateShort(entry.date))} · ${escapeHtml(entry.meal)} · ${escapeHtml(getMemberName(entry.memberId))}</strong>
            <span>${escapeHtml(entry.note || (entry.completed ? "已完成" : "已计划"))}</span>
          </div>
          <div class="outside-actions">
            <button type="button" data-toggle-outside="${entry.id}" aria-label="${entry.completed ? "标记为未完成" : "标记为已完成"}">${entry.completed ? "↺" : "✓"}</button>
            <button type="button" data-delete-outside="${entry.id}" aria-label="删除外餐">×</button>
          </div>
        </article>
      `
    )
    .join("");
}

function openOutsideDialog() {
  renderMemberNames();
  document.querySelector("#outsideDate").value = getPlanningDateIso();
  document.querySelector("#outsideNote").value = "";
  document.querySelector("#outsideDialog").showModal();
}

function handleOutsideSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  outsideMeals.push({
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    memberId: currentUserId,
    date: data.get("date"),
    meal: data.get("meal"),
    note: String(data.get("note") || "").trim(),
    completed: false,
    createdAt: Date.now()
  });
  saveArray(STORAGE.outsideMeals, outsideMeals);
  renderOutsideMeals();
  renderToday();
  renderMenu();
  renderStats();
  form.reset();
  document.querySelector("#outsideDialog").close();
  showToast("外餐计划已保存");
}

function toggleOutsideMeal(id) {
  const entry = outsideMeals.find((item) => item.id === id);
  if (!entry) return;
  entry.completed = !entry.completed;
  saveArray(STORAGE.outsideMeals, outsideMeals);
  renderOutsideMeals();
  renderToday();
  renderMenu();
  renderStats();
  showToast(entry.completed ? "外餐已标记完成" : "外餐已恢复为计划中");
}

function deleteOutsideMeal(id) {
  outsideMeals = outsideMeals.filter((item) => item.id !== id);
  saveArray(STORAGE.outsideMeals, outsideMeals);
  renderOutsideMeals();
  renderToday();
  renderMenu();
  renderStats();
  showToast("外餐计划已删除");
}

function isStandaloneApp() {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true
  );
}

function isIOSDevice() {
  return /iphone|ipad|ipod/i.test(navigator.userAgent);
}

function installBannerWasDismissed() {
  try {
    return window.localStorage.getItem(STORAGE.installDismissed) === "yes";
  } catch {
    return false;
  }
}

function dismissInstallBanner() {
  document.querySelector("#installBanner").hidden = true;
  document.querySelector("#installTopButton").style.display = "none";
  try {
    window.localStorage.setItem(STORAGE.installDismissed, "yes");
  } catch {
    // The banner still hides for the current session.
  }
}

function showInstallBanner() {
  if (isStandaloneApp() || installBannerWasDismissed()) return;
  const banner = document.querySelector("#installBanner");
  banner.hidden = false;
  document.querySelector("#installTopButton").style.display = "inline-flex";
}

function openInstallGuide() {
  const dialog = document.querySelector("#installDialog");
  const steps = document.querySelector("#installSteps");
  const isIOS = isIOSDevice();

  const instructions = isIOS
    ? [
        ["1", "用 Safari 打开本页面。"],
        ["2", "点击浏览器底部的“分享”按钮。"],
        ["3", "选择“添加到主屏幕”，再点击“添加”。"]
      ]
    : [
        ["1", "用 Chrome 或 Edge 打开本页面。"],
        ["2", "点击右上角浏览器菜单。"],
        ["3", "选择“安装应用”或“添加到主屏幕”。"]
      ];

  steps.innerHTML = instructions
    .map(
      ([number, text]) =>
        `<div class="install-step"><strong>${number}</strong><span>${escapeHtml(text)}</span></div>`
    )
    .join("");

  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    showToast("请使用浏览器菜单添加到主屏幕");
  }
}

async function triggerInstall() {
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    document.querySelector("#installBanner").hidden = true;
    return;
  }
  openInstallGuide();
}

function setupInstallExperience() {
  if (isStandaloneApp()) {
    document.querySelector("#installTopButton").style.display = "none";
    document.querySelector("#installBanner").hidden = true;
  }

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    showInstallBanner();
  });

  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    document.querySelector("#installBanner").hidden = true;
    showToast("应用已安装到主屏幕");
  });

  document.querySelector("#installTopButton").addEventListener("click", triggerInstall);
  document.querySelector("#installActionButton").addEventListener("click", triggerInstall);
  document.querySelector("#dismissInstall").addEventListener("click", dismissInstallBanner);
  document.querySelector("#closeInstallDialog").addEventListener("click", () => {
    document.querySelector("#installDialog").close();
  });
  document.querySelector("#installDialog").addEventListener("click", (event) => {
    if (event.target === event.currentTarget) event.currentTarget.close();
  });

  if (isIOSDevice() && !isStandaloneApp()) {
    window.setTimeout(showInstallBanner, 900);
  }
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator) || !window.isSecureContext) return;

  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      // Offline installation remains unavailable without HTTPS.
    });
  });

  window.addEventListener("offline", () => showToast("已离线，将使用本地缓存"));
  window.addEventListener("online", () => showToast("网络已恢复"));
}

function updateTopStatus() {
  const topDate = document.querySelector("#topDate");
  const topWeekday = document.querySelector("#topWeekday");
  const planDuration = document.querySelector("#planDuration");
  const yesterdayProgress = document.querySelector("#yesterdayProgress");
  const homeTitle = document.querySelector("#homeTitle");
  const homeSubtitle = document.querySelector("#homeSubtitle");

  topDate.textContent = new Intl.DateTimeFormat("zh-CN", {
    month: "long",
    day: "numeric"
  }).format(startOfToday());
  topWeekday.textContent = new Intl.DateTimeFormat("zh-CN", {
    weekday: "long"
  }).format(startOfToday());
  planDuration.textContent = `${getTrackedDurationDays()} 天`;
  yesterdayProgress.textContent = getYesterdayProgress();
  homeTitle.textContent = "待会儿吃啥？";
  homeSubtitle.textContent = `${formatDateLong(startOfToday())} · 根据训练和外餐实时调整`;
}

function getNextMealText() {
  const now = new Date();
  const minutes = now.getHours() * 60 + now.getMinutes();
  if (minutes < 8 * 60) return "下一餐：08:00 早餐";
  if (minutes < 12 * 60 + 30) return "下一餐：12:30 午餐";
  if (minutes < 18 * 60 + 30) return "下一餐：18:30 晚餐";
  return "今天三餐已过，按需补充训练后加餐";
}

function renderToday() {
  const next = getNextMealDetails();
  const menu = getWeekMenu(getCurrentWeekDayIndex());
  const outside = getOutsideMealsFor(menu.date, next.label).filter(
    (item) => item.memberId === currentUserId
  );
  const outsideNames = outside.map((item) => getMemberName(item.memberId)).join("、");
  document.querySelector("#homeSubtitle").textContent = `${next.label} · 第 ${getCurrentWeekDayIndex() + 1} 个计划日`;
  document.querySelector("#nextMealName").textContent = next.meal.title;
  document.querySelector("#nextMealTime").textContent =
    `${String(Math.floor(next.at / 60)).padStart(2, "0")}:${String(next.at % 60).padStart(2, "0")} · ${getMealCalorieText(next.meal)} · 点击下方展开操作指南`;

  document.querySelector("#todayGuideContent").innerHTML = `
    <div class="guide-block">
      <strong>这一餐的具体内容</strong>
      <ul>${next.meal.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
    </div>
    <div class="guide-block">
      <strong>两人分别多少量</strong>
      <p><b>${escapeHtml(getMemberName("a"))}</b>：${escapeHtml(getMealPersonPortion(next.key, "a", next.meal.title))}</p>
      <p><b>${escapeHtml(getMemberName("b"))}</b>：${escapeHtml(getMealPersonPortion(next.key, "b", next.meal.title))}</p>
    </div>
    <div class="guide-block">
      <strong>操作步骤</strong>
      <ol>
        <li>提前 10 分钟准备食材；肉类、鱼虾彻底加热，蔬菜尽量蒸或少油快炒。</li>
        <li>先分好两人的蛋白质和主食，再共同分配蔬菜，避免边吃边添。</li>
        <li>按本餐份量执行；训练加餐只在明日训练计划板块中安排。</li>
        ${outside.length ? `<li>${escapeHtml(outsideNames)} 已安排外餐，其余成员按本餐计划执行。</li>` : ""}
      </ol>
    </div>
  `;

  const todayLogs = logs.filter(
    (entry) => entry.date === isoToday() && entry.personId === currentUserId
  );
  if (!todayLogs.length) {
    document.querySelector("#todayFeedbackContext").innerHTML =
      `<span class="today-feedback-empty">${getAvatarMarkup(currentUserId)} ${escapeHtml(getMemberName(currentUserId))}：今日未打卡</span>`;
  } else {
    const latest = todayLogs[todayLogs.length - 1];
    const meals = new Set(todayLogs.flatMap((entry) => entry.meals));
    const calorieText = latest.calories
      ? ` · 卡路里 ${latest.calories}${latest.calorieTarget ? `/${latest.calorieTarget}` : ""}`
      : "";
    document.querySelector("#todayFeedbackContext").innerHTML = `
      <span>
        ${getAvatarMarkup(currentUserId)}
        <strong>${escapeHtml(getMemberName(currentUserId))}</strong>
        餐次 ${meals.size}/4 · 饥饿 ${latest.hunger}/5 · 精力 ${latest.energy}/5${calorieText}
      </span>
    `;
  }

  renderTodayFullMenu();
  renderTodaySnack();
  renderActiveEmergency();
}

function renderTodayFullMenu() {
  const menu = getWeekMenu(getCurrentWeekDayIndex());
  const meals = [
    { label: "早餐", time: "08:00", meal: menu.meals.breakfast },
    { label: "午餐", time: "12:30", meal: menu.meals.lunch },
    { label: "晚餐", time: "18:30", meal: menu.meals.dinner }
  ];
  document.querySelector("#todayFullMenuContent").innerHTML = `
    <div class="full-menu-list">
      ${meals
        .map(
          ({ label, time, meal }) => `
            <article>
              <strong>${label} · ${time} · ${escapeHtml(meal.title)}</strong>
              <p>${escapeHtml(meal.items.join("；"))}</p>
              <small>${escapeHtml(getMealCalorieText(meal))}</small>
            </article>
          `
        )
        .join("")}
    </div>
  `;
}

function getTrainingSnackSuggestion(memberId, training) {
  if (training.strength && training.cardio) {
    return memberId === "a"
      ? "香蕉 1 根 + 无糖酸奶 200 g，或增加约 100–150 g 熟主食。"
      : "香蕉半根 + 无糖酸奶 150 g，或增加约 50–100 g 熟主食。";
  }
  if (training.strength) {
    return memberId === "a"
      ? "训练后：香蕉 1 根 + 牛奶或豆浆 250 ml。"
      : "训练后：水果半份 + 牛奶或酸奶 150 ml。";
  }
  return "正常饮水和下一餐；超过 60 分钟或大量出汗时再加一份水果。";
}

function renderTrainingSnackSection(date, title) {
  const memberRows = ["a", "b"]
    .map((memberId) => {
      const training = getTrainingFor(date, memberId);
      const types = [
        training.strength ? "力量" : "",
        training.cardio ? "有氧" : ""
      ].filter(Boolean);
      if (!types.length) {
        return `<p class="snack-rest-row">${getAvatarMarkup(memberId)}<strong>${escapeHtml(getMemberName(memberId))}</strong><span>休息，不安排额外加餐</span></p>`;
      }
      return `<p class="snack-training-row">${getAvatarMarkup(memberId)}<strong>${escapeHtml(getMemberName(memberId))} · ${types.join(" + ")}</strong><span>${escapeHtml(getTrainingSnackSuggestion(memberId, training))}</span></p>`;
    })
    .join("");
  return `<div class="snack-training-section"><h3>${title}</h3>${memberRows}</div>`;
}

function renderTodaySnack() {
  const today = isoToday();
  const todayHasTraining = ["a", "b"].some((memberId) => {
    const training = getTrainingFor(today, memberId);
    return training.strength || training.cardio;
  });
  document.querySelector("#todaySnackContent").innerHTML = `
    ${
      todayHasTraining
        ? renderTrainingSnackSection(today, "今天")
        : `<div class="snack-rest-message">今天没有训练计划，按正常三餐执行，不安排额外加餐。</div>`
    }
  `;
}

function getNextMealDetails() {
  const currentMenu = getWeekMenu(getCurrentWeekDayIndex());
  const now = new Date();
  const minutes = now.getHours() * 60 + now.getMinutes();
  const meals = [
    { at: 8 * 60, label: "早餐", key: "breakfast" },
    { at: 12 * 60 + 30, label: "午餐", key: "lunch" },
    { at: 18 * 60 + 30, label: "晚餐", key: "dinner" }
  ];
  const upcoming = meals.find((meal) => minutes < meal.at);
  if (upcoming) {
    return { ...upcoming, meal: currentMenu.meals[upcoming.key] };
  }

  const nextWeekDay = (getCurrentWeekDayIndex() + 1) % 7;
  const nextMenuIndex = getCurrentWeekIndex() + (nextWeekDay === 0 ? 1 : 0);
  const tomorrow = getWeekMenu(nextWeekDay, nextMenuIndex);
  return { at: 8 * 60, label: "早餐", key: "breakfast", meal: tomorrow.meals.breakfast };
}

function renderDayTabs() {
  const todayIndex = getCurrentWeekDayIndex();
  const weekIndex = getCurrentWeekIndex();
  document.querySelector("#dayTabs").innerHTML = menus
    .map((_, index) => {
      const menu = getWeekMenu(index, weekIndex);
      return `
        <button
          class="day-tab ${index === selectedMenuIndex ? "active" : ""} ${index === todayIndex ? "today" : ""}"
          type="button"
          role="tab"
          aria-selected="${index === selectedMenuIndex}"
          data-menu-index="${index}"
        >
          <span>${menu.short}</span>
          <strong>${index + 1}</strong>
        </button>
      `;
    })
    .join("");
}

function renderMenu() {
  const menu = getWeekMenu(selectedMenuIndex);
  const weekStart = getWeekStartDate(menu.weekIndex);
  const weekEnd = getWeekEndDate(menu.weekIndex);
  document.querySelector("#menuWeekEyebrow").textContent = "THIS WEEK";
  document.querySelector("#menuWeekTitle").textContent = "本周菜单";
  document.querySelector("#menuWeekDescription").textContent = `${formatDateShort(toIsoDate(weekStart))} 至 ${formatDateShort(toIsoDate(weekEnd))}，反馈会自动影响后续出现方式。`;
  document.querySelector("#menuDayNumber").textContent = `本周第 ${menu.dayIndex + 1} 天`;
  document.querySelector("#menuDayTitle").textContent = menu.weekday;
  document.querySelector("#menuDayDate").textContent = formatDateShort(menu.date);

  const mealDefs = [
    { key: "breakfast", label: "早餐", time: "08:00", icon: "早" },
    { key: "lunch", label: "午餐", time: "12:30", icon: "午" },
    { key: "dinner", label: "晚餐", time: "18:30", icon: "晚" }
  ];

  document.querySelector("#menuMeals").innerHTML = mealDefs
    .map((mealDef) => {
      const meal = menu.meals[mealDef.key];
      const outside = getOutsideMealsFor(menu.date, mealDef.label);
      const outsideText = outside
        .map((item) => `${getMemberName(item.memberId)}${item.completed ? "已完成" : "已计划"}`)
        .join("、");
      return `
        <section class="meal-block">
          <div class="meal-title-row">
            <span class="meal-icon">${mealDef.icon}</span>
            <h3>${mealDef.label} · ${escapeHtml(meal.title)}</h3>
            <span>${mealDef.time}</span>
          </div>
          <div class="meal-items">
            ${meal.items.map((item) => `<p>${escapeHtml(item)}</p>`).join("")}
          </div>
          <p class="meal-calorie-note">${escapeHtml(getMealCalorieText(meal))}</p>
          <p class="portion-caption">两人本餐份量 · 参考</p>
          <div class="meal-person-portions">
            <div>
              <span>${escapeHtml(getMemberName("a"))}</span>
              <strong>${escapeHtml(getMealPersonPortion(mealDef.key, "a", meal.title))}</strong>
            </div>
            <div>
              <span>${escapeHtml(getMemberName("b"))}</span>
              <strong>${escapeHtml(getMealPersonPortion(mealDef.key, "b", meal.title))}</strong>
            </div>
          </div>
          ${meal.simplified ? `<p class="meal-outside-note">已根据“${escapeHtml(feedbackOptions.find((item) => item.value === meal.feedback)?.label || "反馈")}”显示简化方案。</p>` : ""}
          ${outside.length ? `<p class="meal-outside-note">外餐安排：${escapeHtml(outsideText)}</p>` : ""}
          <div class="meal-feedback" aria-label="菜品反馈">
            <span>这道菜</span>
            ${feedbackOptions
              .map(
                (option) => `
                  <button
                    class="feedback-button ${meal.feedback === option.value ? "active" : ""}"
                    type="button"
                    data-feedback="${option.value}"
                    data-menu-item="${meal.menuItemId}"
                    aria-pressed="${meal.feedback === option.value}"
                  >${option.label}</button>
                `
              )
              .join("")}
          </div>
        </section>
      `;
    })
    .join("");

  renderDayTabs();
  renderNextWeekPreview();
  updateMenuTrainingAdjustment();
}

function renderNextWeekPreview() {
  const nextWeekIndex = getCurrentWeekIndex() + 1;
  const scope = getNextWeekScope();
  document.querySelector("#nextWeekScope").innerHTML =
    `<strong>${escapeHtml(scope.title)}</strong><ul>${scope.items
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("")}</ul>`;
  document.querySelector("#nextWeekPreview").innerHTML = menus
    .map((_, dayIndex) => {
      const menu = getWeekMenu(dayIndex, nextWeekIndex);
      return `
        <article class="next-week-day">
          <header>
            <strong>${escapeHtml(menu.short)}</strong>
            <span>${formatDateShort(menu.date)}</span>
          </header>
          <div class="next-week-line">
            <b>早</b>
            <div><strong>${escapeHtml(menu.meals.breakfast.title)}</strong><small>${escapeHtml(getMealCalorieText(menu.meals.breakfast))}</small></div>
          </div>
          <div class="next-week-line">
            <b>午</b>
            <div><strong>${escapeHtml(menu.meals.lunch.title)}</strong><small>${escapeHtml(getMealCalorieText(menu.meals.lunch))}</small></div>
          </div>
          <div class="next-week-line">
            <b>晚</b>
            <div><strong>${escapeHtml(menu.meals.dinner.title)}</strong><small>${escapeHtml(getMealCalorieText(menu.meals.dinner))}</small></div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderShopping() {
  const hasExistingGroups = Boolean(document.querySelector(".shopping-group"));
  const openGroups = new Set(
    [...document.querySelectorAll(".shopping-group[open]")].map((element) => element.dataset.groupIndex)
  );
  if (!hasExistingGroups) openGroups.add("0");
  const weekIndex = getCurrentWeekIndex();
  document.querySelector("#shoppingWeekDescription").textContent =
    `本周 · ${formatDateShort(toIsoDate(getWeekStartDate(weekIndex)))} 至 ${formatDateShort(toIsoDate(getWeekEndDate(weekIndex)))}；按早餐、午餐和晚餐采购，不单独设置加餐采购项。`;
  document.querySelector("#shoppingGroups").innerHTML = shoppingGroups
    .map(
      (group, groupIndex) => {
        const groupCompletion = Math.round(
          (group.items.reduce((sum, item) => {
            const quantity = Number(shoppingProgress[item.id]?.quantity || 0);
            return sum + Math.min(1, quantity / item.target);
          }, 0) /
            group.items.length) *
            100
        );
        return `
        <details class="shopping-group" data-group-index="${groupIndex}" ${openGroups.has(String(groupIndex)) ? "open" : ""}>
          <summary>
            <h2>${escapeHtml(group.title)}</h2>
            <span>${groupCompletion}%</span>
          </summary>
          <div class="shopping-group-body">
          ${group.items
            .map((item) => {
              const state = shoppingProgress[item.id] || {};
              const quantity = Number(state.quantity || 0);
              const substitute = state.substitute || "";
              const displayName = substitute || item.name;
              const suggestedReason = getSuggestedDeviationReason({
                ...item,
                quantity,
                substitute
              });
              const suggestedLabel =
                deviationReasonOptions.find((option) => option.value === suggestedReason)?.label ||
                "";
              return `
                <article class="shopping-item" data-shopping-item="${item.id}">
                  <div class="shopping-item-head">
                    <strong>${escapeHtml(displayName)}</strong>
                    <span>计划 ${formatQuantity(item.target, item.unit)}</span>
                  </div>
                  <label class="shopping-substitute">
                    <span>替换采购</span>
                    <select data-shopping-substitute="${item.id}">
                      <option value="">原计划</option>
                      ${item.substitutes
                        .map(
                          (name) =>
                            `<option value="${escapeHtml(name)}" ${substitute === name ? "selected" : ""}>${escapeHtml(name)}</option>`
                        )
                        .join("")}
                    </select>
                  </label>
                  <div class="shopping-quantity-row">
                    <span class="shopping-bought-label">已采购</span>
                    <input
                      type="number"
                      min="0"
                      step="${item.unit === "g" || item.unit === "ml" ? 50 : 1}"
                      inputmode="decimal"
                      value="${quantity || ""}"
                      placeholder="0"
                      data-shopping-quantity="${item.id}"
                      aria-label="${escapeHtml(displayName)}实际采购数量"
                    />
                    <span>/ ${formatQuantity(item.target, item.unit)}</span>
                    <strong data-shopping-percent="${item.id}">${Math.round(Math.min(100, (quantity / item.target) * 100))}%</strong>
                  </div>
                  <label class="item-deviation-reason" data-deviation-control="${item.id}" ${quantity > 0 ? "" : "hidden"}>
                    <span>偏离原因</span>
                    <select data-shopping-reason="${item.id}">
                      <option value="">请选择</option>
                      ${deviationReasonOptions
                        .map(
                          (option) =>
                            `<option value="${option.value}" ${state.reason === option.value ? "selected" : ""}>${option.label}</option>`
                        )
                        .join("")}
                    </select>
                  </label>
                  <small class="reason-suggestion" data-reason-suggestion="${item.id}" ${quantity > 0 && suggestedLabel ? "" : "hidden"}>${suggestedLabel ? `系统建议：${suggestedLabel}；也可自行选择其他原因` : ""}</small>
                  <div class="item-progress">
                    <span data-shopping-bar="${item.id}" style="width:${Math.min(100, (quantity / item.target) * 100)}%"></span>
                  </div>
                </article>
              `;
            })
            .join("")}
          </div>
        </details>
      `;
      }
    )
    .join("");
  updateShoppingProgress();
}

function updateShoppingProgress() {
  const summary = getShoppingSummary();
  document.querySelector("#shoppingCount").textContent =
    `${summary.completed} / ${summary.total} 项`;
  document.querySelector("#shoppingProgressBar").style.width = `${summary.completion}%`;
  document.querySelector("#shoppingDeviation").textContent = `${summary.deviation}%`;
}

function formatQuantity(value, unit) {
  const formatted = Number.isInteger(value) ? value : Number(value).toFixed(1);
  return `${formatted} ${unit}`;
}

function getShoppingSummary() {
  const items = shoppingGroups.flatMap((group) => group.items);
  const entered = items.filter((item) => Number(shoppingProgress[item.id]?.quantity || 0) > 0);
  const completed = items.filter(
    (item) => Number(shoppingProgress[item.id]?.quantity || 0) >= item.target
  ).length;
  const completion = Math.round(
    (items.reduce((sum, item) => {
      const quantity = Number(shoppingProgress[item.id]?.quantity || 0);
      return sum + Math.min(1, quantity / item.target);
    }, 0) /
      items.length) *
      100
  );
  const deviation = entered.length
    ? Math.round(
        (entered.reduce((sum, item) => {
          const quantity = Number(shoppingProgress[item.id].quantity);
          return sum + Math.abs(quantity - item.target) / item.target;
        }, 0) /
          entered.length) *
          100
      )
    : 0;
  return { total: items.length, completed, completion, deviation };
}

function getDeviationItems() {
  return shoppingGroups
    .flatMap((group) => group.items)
    .map((item) => {
      const state = shoppingProgress[item.id] || {};
      return {
        ...item,
        quantity: Number(state.quantity || 0),
        substitute: state.substitute || "",
        reason: state.reason || ""
      };
    })
    .filter(
      (item) =>
        item.quantity > 0 &&
        Math.abs(item.quantity - item.target) / item.target > 0.1
    );
}

function getSuggestedDeviationReason(item) {
  if (item.substitute) return "substitution";
  if (item.quantity < item.target) return "usage_low";
  if (item.quantity > item.target) return "usage_high";
  return "";
}

function getEffectiveDeviationReason(item) {
  return item.reason || getSuggestedDeviationReason(item);
}

function renderPurchaseAnalysis() {
  document.querySelector("#purchaseDeviationValue").textContent =
    `${getShoppingSummary().deviation}%`;
  const deviationItems = getDeviationItems();
  document.querySelector("#purchaseAnalysisResult").innerHTML = `
    ${
      deviationItems.length
        ? `<div class="item-analysis-list">${deviationItems
            .map((item) => {
              const itemDeviation = Math.round(
                (Math.abs(item.quantity - item.target) / item.target) * 100
              );
              const effectiveReason = getEffectiveDeviationReason(item);
              const reasonLabel =
                deviationReasonOptions.find((option) => option.value === effectiveReason)?.label ||
                "原因未选择";
              return `<div class="item-analysis-row">
                <strong>${escapeHtml(item.substitute || item.name)}</strong>
                <span>${formatQuantity(item.quantity, item.unit)} / ${formatQuantity(item.target, item.unit)} · 偏离 ${itemDeviation}%</span>
                <em>${escapeHtml(reasonLabel)}${item.reason ? "" : " · 系统推荐"}</em>
              </div>`;
            })
            .join("")}</div>`
        : "<p>本周没有超过 10% 的单品采购偏差。</p>"
    }
  `;
}

function getNextWeekScope() {
  const items = getDeviationItems();
  const purchaseAdjustments = [];
  const unavailable = items.filter((item) =>
    ["shortage", "substitution"].includes(getEffectiveDeviationReason(item))
  );
  if (unavailable.length) {
    purchaseAdjustments.push(
      `替换或优先采购：${unavailable
        .map((item) => item.substitute || item.name)
        .slice(0, 5)
        .join("、")}。`
    );
  }
  const inventoryItems = items.filter(
    (item) => getEffectiveDeviationReason(item) === "inventory"
  );
  if (inventoryItems.length) {
    purchaseAdjustments.push(
      `优先消耗库存：${inventoryItems
        .map((item) => item.substitute || item.name)
        .slice(0, 5)
        .join("、")}。`
    );
  }
  if (items.some((item) => getEffectiveDeviationReason(item) === "outside")) {
    purchaseAdjustments.push("对应外餐日减少备餐份量，优先使用耐储存食材。");
  }
  if (
    items.some((item) =>
      ["usage_low", "usage_high"].includes(getEffectiveDeviationReason(item))
    )
  ) {
    purchaseAdjustments.push("采购数量按本周实际用量修正，食材种类保持不变。");
  }
  const unclassified = items.filter((item) => !getEffectiveDeviationReason(item));
  if (unclassified.length && purchaseAdjustments.length === 0) {
    purchaseAdjustments.push(`有 ${unclassified.length} 项采购偏差尚未选择原因，暂时保持原食材范围。`);
  }
  if (purchaseAdjustments.length === 0) {
    purchaseAdjustments.push("按当前菜单执行，暂无单品采购调整。");
  }

  const adjustments = [...purchaseAdjustments];
  const goal = getGoal(currentUserId);
  const currentWeight = getLatestWeight(currentUserId);
  const planDeviation = getPlanDeviation(goal, currentWeight);
  if (goal.targetWeight) {
    adjustments.push(
      planDeviation
        ? `按体重目标，下周预计${planDeviation.gap > 0 ? `需要追上 ${planDeviation.gap}%` : "保持当前进度"}，主餐份量按当前计划延续。`
        : `体重目标 ${goal.startWeight || "—"} → ${goal.targetWeight} kg，下周继续记录体重并观察趋势。`
    );
  }

  const nextWeekIndex = getCurrentWeekIndex() + 1;
  const nextWeekDates = getWeekDateStrings(nextWeekIndex);
  const trainingDays = nextWeekDates.filter((date) => {
    const training = getTrainingFor(date, currentUserId);
    return training.strength || training.cardio;
  }).length;
  adjustments.push(
    trainingDays
      ? `已登记 ${trainingDays} 天训练，训练日保留主食并增加对应训练加餐。`
      : "目前没有登记下周训练计划，暂不安排训练加餐。"
  );

  const outsideCount = outsideMeals.filter(
    (entry) => entry.memberId === currentUserId && nextWeekDates.includes(entry.date)
  ).length;
  if (outsideCount) {
    adjustments.push(`下周已安排 ${outsideCount} 次外餐，对应餐次减少采购和备餐。`);
  }

  const userFeedback = dishFeedback[currentUserId] || {};
  const simplifiedCount = Object.values(userFeedback).filter(
    (value) => value === "toomuch" || value === "dislike"
  ).length;
  if (simplifiedCount) {
    adjustments.push(`已根据你的反馈简化或替换 ${simplifiedCount} 道菜。`);
  }
  const calculatedCalories = calculateCalorieTarget(currentUserId);
  if (calculatedCalories) {
    adjustments.push(`根据你的资料，每日目标卡路里自动计算为 ${calculatedCalories} kcal。`);
  }
  const todayNote = dailyNotes[currentUserId]?.[isoToday()]?.trim();
  if (todayNote) {
    adjustments.push(`根据你的今日备注“${todayNote}”，下周菜单会优先调整相应食材和执行难度。`);
  }

  return {
    title: "下周食材范围调整",
    items: adjustments
  };
}

function getWeekDateStrings(weekIndex, elapsedOnly = false) {
  const start = getWeekStartDate(weekIndex);
  const count = elapsedOnly && weekIndex === getCurrentWeekIndex()
    ? getCurrentWeekDayIndex() + 1
    : 7;
  return Array.from({ length: count }, (_, index) => toIsoDate(addDays(start, index)));
}

function getWeekStats(weekIndex = getCurrentWeekIndex()) {
  const dateSet = new Set(getWeekDateStrings(weekIndex, true));
  const weekLogs = logs.filter(
    (entry) => dateSet.has(entry.date) && entry.personId === currentUserId
  );
  const latestByMemberDate = new Map();
  weekLogs.forEach((entry) => {
    const key = `${entry.date}-${entry.personId || entry.personName || entry.person}`;
    const current = latestByMemberDate.get(key);
    if (!current || entry.createdAt > current.createdAt) latestByMemberDate.set(key, entry);
  });
  const latestLogs = [...latestByMemberDate.values()];
  const completedMealKeys = new Set();
  weekLogs.forEach((entry) => {
    const personKey = entry.personId || entry.personName || entry.person || "member";
    entry.meals
      .filter((meal) => ["早餐", "午餐", "晚餐"].includes(meal))
      .forEach((meal) => completedMealKeys.add(`${entry.date}-${personKey}-${meal}`));
  });
  const completedMeals = completedMealKeys.size;
  const average = (values) =>
    values.length ? Math.round((values.reduce((sum, value) => sum + value, 0) / values.length) * 10) / 10 : 0;

  let strengthDays = 0;
  let cardioDays = 0;
  dateSet.forEach((date) => {
    const training = getTrainingFor(date, currentUserId);
    if (training.strength) strengthDays += 1;
    if (training.cardio) cardioDays += 1;
  });

  const outside = outsideMeals.filter(
    (entry) => dateSet.has(entry.date) && entry.memberId === currentUserId
  );
  return {
    dates: dateSet,
    expectedMeals: dateSet.size * 3,
    completedMeals,
    logCount: latestLogs.length,
    hunger: average(latestLogs.map((entry) => Number(entry.hunger)).filter(Number.isFinite)),
    energy: average(latestLogs.map((entry) => Number(entry.energy)).filter(Number.isFinite)),
    strengthDays,
    cardioDays,
    outsidePlanned: outside.length,
    outsideCompleted: outside.filter((entry) => entry.completed).length
  };
}

function renderStats() {
  const stats = getWeekStats();
  const goal = getGoal(currentUserId);
  const currentWeight = getLatestWeight(currentUserId);
  const planDeviation = getPlanDeviation(goal, currentWeight);
  const cards = [
    [
      "当前体重",
      currentWeight ? `${currentWeight} kg` : "未记录",
      goal.targetWeight ? `目标 ${goal.targetWeight} kg` : "尚未设置体重目标"
    ],
    [
      "计划偏离度",
      planDeviation
        ? planDeviation.gap > 0
          ? `落后 ${planDeviation.gap}%`
          : planDeviation.gap < 0
            ? `领先 ${Math.abs(planDeviation.gap)}%`
            : "符合计划"
        : "—",
      planDeviation
        ? `预期 ${planDeviation.expected}% · 实际 ${planDeviation.actual}%`
        : "完善目标后计算"
    ],
    ["餐次完成", `${stats.completedMeals} / ${stats.expectedMeals}`, "本周已记录主餐"],
    ["训练", `${stats.strengthDays} 力量`, `${stats.cardioDays} 次有氧`],
    ["外餐", `${stats.outsidePlanned} 次`, `已完成 ${stats.outsideCompleted} 次`],
    ["平均反馈", `饥饿 ${stats.hunger || "—"}`, `精力 ${stats.energy || "—"}`]
  ];
  document.querySelector("#statsGrid").innerHTML = cards
    .map(
      ([title, value, note]) => `
        <article class="stat-card">
          <span>${escapeHtml(title)}</span>
          <strong>${escapeHtml(value)}</strong>
          <p>${escapeHtml(note)}</p>
        </article>
      `
    )
    .join("");
  renderPurchaseAnalysis();
  renderHistory();
}

function renderHistory() {
  const section = document.querySelector("#historySection");
  section.hidden = !historyVisible;
  if (!historyVisible) return;

  section.innerHTML = `
    <h2>过去 8 周</h2>
    <div class="history-list">
      ${Array.from({ length: 8 }, (_, index) => getCurrentWeekIndex() - index - 1)
        .map((weekIndex) => {
          const stats = getWeekStats(weekIndex);
          return `
            <article class="history-row">
              <div>
                <strong>${formatDateShort(toIsoDate(getWeekStartDate(weekIndex)))} - ${formatDateShort(toIsoDate(getWeekEndDate(weekIndex)))}</strong>
                <span>餐次 ${stats.completedMeals}/${stats.expectedMeals} · 力量 ${stats.strengthDays} · 有氧 ${stats.cardioDays}</span>
              </div>
              <span>饥饿 ${stats.hunger || "—"} · 精力 ${stats.energy || "—"}</span>
            </article>
          `;
        })
        .join("")}
    </div>
  `;
}

function getGoal(memberId) {
  const stored = goals[memberId] || {};
  return {
    startDate: "",
    startWeight: "",
    targetDate: "",
    targetWeight: "",
    ...stored,
    types: ["weight"]
  };
}

function getLatestWeight(memberId) {
  const entry = logs
    .filter((item) => item.personId === memberId && Number(item.weight) > 0)
    .sort((a, b) => `${b.date}-${b.createdAt}`.localeCompare(`${a.date}-${a.createdAt}`))[0];
  return entry ? Number(entry.weight) : null;
}

function getProfileDetails(memberId) {
  return {
    ...DEFAULT_PROFILE_DETAILS[memberId],
    ...(profileDetails[memberId] || {})
  };
}

function calculateCalorieTarget(memberId, goalOverride = null) {
  const goal = goalOverride || getGoal(memberId);
  const details = getProfileDetails(memberId);
  const weight = getLatestWeight(memberId) || Number(goal.startWeight);
  const height = Number(details.height);
  const age = Number(details.age);
  if (!weight || !height || !age) return 0;

  const sexOffset = details.sex === "female" ? -161 : 5;
  const bmr = 10 * weight + 6.25 * height - 5 * age + sexOffset;
  const weekDates = getWeekDateStrings(getCurrentWeekIndex());
  const trainingDays = weekDates.filter((date) => {
    const training = getTrainingFor(date, memberId);
    return training.strength || training.cardio;
  }).length;
  const activityFactor =
    trainingDays >= 6 ? 1.7 : trainingDays >= 4 ? 1.55 : trainingDays >= 2 ? 1.4 : 1.25;
  let target = bmr * activityFactor;
  const startWeight = Number(goal.startWeight);
  const targetWeight = Number(goal.targetWeight);
  if (goal.startDate && goal.targetDate && startWeight && targetWeight) {
    const totalDays = Math.max(7, dayDifference(parseLocalDate(goal.startDate), parseLocalDate(goal.targetDate)));
    const requiredDailyChange = (Math.abs(targetWeight - startWeight) * 7700) / totalDays;
    const adjustment = Math.min(500, Math.max(150, Math.round(requiredDailyChange / 50) * 50));
    if (targetWeight < startWeight) target -= adjustment;
    if (targetWeight > startWeight) target += Math.min(300, adjustment);
  }
  const safetyFloor = details.sex === "female" ? 1500 : 1800;
  target = Math.max(safetyFloor, target);
  return Math.round(target / 50) * 50;
}

function getCalorieRecommendationLabel(memberId, goalOverride = null) {
  const recommendation = calculateCalorieTarget(memberId, goalOverride);
  if (!recommendation) return "系统推荐：完善资料后计算";
  const details = getProfileDetails(memberId);
  const safetyFloor = details.sex === "female" ? 1500 : 1800;
  return `系统推荐：${recommendation} kcal${recommendation === safetyFloor ? "（已按安全下限）" : ""}`;
}

function getGoalProgress(goal, currentWeight) {
  const start = Number(goal.startWeight);
  const current = Number(currentWeight);
  const target = Number(goal.targetWeight);
  if (!start || !current || !target || start === target) return 0;
  return Math.max(0, Math.min(100, Math.round(((start - current) / (start - target)) * 100)));
}

function getPlanDeviation(goal, currentWeight) {
  const start = Number(goal.startWeight);
  const target = Number(goal.targetWeight);
  const current = Number(currentWeight);
  if (!goal.startDate || !goal.targetDate || !start || !target || !current) {
    return null;
  }
  const startDate = parseLocalDate(goal.startDate);
  const targetDate = parseLocalDate(goal.targetDate);
  const totalMs = targetDate - startDate;
  if (totalMs <= 0 || start === target) return null;
  const expected = Math.max(0, Math.min(1, (startOfToday() - startDate) / totalMs));
  const actual = Math.max(0, Math.min(1, (start - current) / (start - target)));
  const gap = Math.round((expected - actual) * 100);
  return {
    expected: Math.round(expected * 100),
    actual: Math.round(actual * 100),
    gap
  };
}

function getAvatarMarkup(memberId, className = "") {
  const source = avatars[memberId];
  if (source) {
    return `<img class="member-avatar ${className}" src="${source}" alt="${escapeHtml(getMemberName(memberId))}" />`;
  }
  return `<span class="member-avatar avatar-fallback ${className}">${escapeHtml(getMemberName(memberId).slice(0, 1))}</span>`;
}

function applyTheme() {
  const theme = ["pink", "light"].includes(themes[currentUserId])
    ? themes[currentUserId]
    : "light";
  document.body.dataset.theme = theme;
  document.querySelectorAll("button[data-theme]").forEach((button) => {
    button.classList.toggle("active", button.dataset.theme === theme);
  });
}

function renderMyPage() {
  const memberId = currentUserId;
  const goal = getGoal(memberId);
  const draft = goalDrafts[memberId] || goal;
  const currentWeight = getLatestWeight(memberId);
  const progress = getGoalProgress(goal, currentWeight);
  const planDeviation = getPlanDeviation(goal, currentWeight);
  const calorieTarget = calculateCalorieTarget(memberId);
  const profile = getProfileDetails(memberId);
  const goalDetailsOpen = !goal.startDate || Boolean(goalDrafts[memberId]);
  document.querySelector("#goalGrid").innerHTML = `
    <div class="goal-single">
      <span>${goalOptions[0].icon}</span>
      <div><strong>${goalOptions[0].name}</strong><p>${goalOptions[0].description}</p></div>
    </div>
    <article class="goal-card" data-goal-card="${memberId}">
      <header>
        ${getAvatarMarkup(memberId)}
        <div><strong>${escapeHtml(getMemberName(memberId))}</strong><span>目标完成度</span></div>
        <b>${currentWeight ? `${progress}%` : "未记录"}</b>
      </header>
      <div class="current-weight-display">
        <span>当前体重</span>
        <div><strong>${currentWeight || "—"}</strong><em>kg</em></div>
        <p>${currentWeight ? "由最近一次打卡自动同步" : "在今日打卡中填写体重后自动显示"}</p>
      </div>
      <div class="goal-timeline">
        <div class="goal-progress"><span style="width:${progress}%"></span></div>
        <p>${planDeviation ? `预期完成 ${planDeviation.expected}% · 实际完成 ${planDeviation.actual}%` : "填写完整目标和打卡体重后显示计划偏离"}</p>
      </div>
      <div class="goal-calorie-summary">
        <span>每日目标卡路里</span>
        <strong>${goal.calorieTarget || calorieTarget || "—"}${goal.calorieTarget || calorieTarget ? " kcal" : ""}</strong>
        <small>${getCalorieRecommendationLabel(memberId)}</small>
      </div>
      <details class="goal-settings-details" ${goalDetailsOpen ? "open" : ""}>
        <summary>目标设置</summary>
        <div class="goal-fields">
          <label><span class="field-label-text">起始日期</span><span class="date-input-shell"><input type="date" data-goal-field="startDate" data-member="${memberId}" value="${draft.startDate || ""}" /></span></label>
          <label><span class="field-label-text">起始体重 kg</span><input type="number" step="0.1" data-goal-field="startWeight" data-member="${memberId}" value="${draft.startWeight || ""}" /></label>
          <label><span class="field-label-text">目标达成日期</span><span class="date-input-shell"><input type="date" data-goal-field="targetDate" data-member="${memberId}" value="${draft.targetDate || ""}" /></span></label>
          <label><span class="field-label-text">目标体重 kg</span><input type="number" step="0.1" data-goal-field="targetWeight" data-member="${memberId}" value="${draft.targetWeight || ""}" /></label>
        </div>
        <label class="goal-calorie-target">
          <span class="field-label-text">实际每日目标 kcal</span>
          <input type="number" inputmode="numeric" min="0" step="50" data-goal-field="calorieTarget" data-member="${memberId}" value="${draft.calorieTarget || ""}" placeholder="${calorieTarget || ""}" />
        </label>
        <button class="primary-button goal-save-button" id="saveGoalSettings" type="button">确认并收起</button>
      </details>
    </article>
  `;

  document.querySelector("#profileList").innerHTML = `
        <article class="profile-row">
          <label class="avatar-picker">
            ${getAvatarMarkup(memberId)}
            <input type="file" accept="image/*" data-avatar-input="${memberId}" />
            <span>更换头像</span>
          </label>
          <div class="profile-fields">
            <label class="field-label" for="profile-name-${memberId}">昵称</label>
            <input class="field-control" id="profile-name-${memberId}" type="text" maxlength="12" value="${escapeHtml(getMemberName(memberId))}" data-profile-name="${memberId}" />
            <div class="profile-detail-grid">
              <label>性别
                <select data-profile-detail="sex">
                  <option value="male" ${profile.sex === "male" ? "selected" : ""}>男</option>
                  <option value="female" ${profile.sex === "female" ? "selected" : ""}>女</option>
                </select>
              </label>
              <label>年龄<input type="number" min="18" max="100" data-profile-detail="age" value="${profile.age || ""}" /></label>
              <label>身高 cm<input type="number" min="100" max="230" data-profile-detail="height" value="${profile.height || ""}" /></label>
            </div>
          </div>
        </article>
      `;

  updateOverallDeviation();
  applyTheme();
  renderSexSpecificSection();
}

function renderSexSpecificSection() {
  const profile = getProfileDetails(currentUserId);
  const title = document.querySelector("#sexSpecificTitle");
  const subtitle = document.querySelector("#sexSpecificSubtitle");
  const content = document.querySelector("#sexSpecificContent");

  if (profile.sex === "female") {
    title.textContent = "生理期记录";
    subtitle.textContent = "仅自己可见";
    const records = periodRecords
      .filter((entry) => entry.memberId === currentUserId)
      .sort((a, b) => b.date.localeCompare(a.date));
    const ascendingRecords = records.slice().sort((a, b) => a.date.localeCompare(b.date));
    const cycleLengths = ascendingRecords
      .slice(1)
      .map((entry, index) =>
        dayDifference(
          parseLocalDate(ascendingRecords[index].date),
          parseLocalDate(entry.date)
        )
      )
      .filter((days) => days > 0 && days < 120);
    const averageCycle = cycleLengths.length
      ? Math.round(cycleLengths.reduce((sum, days) => sum + days, 0) / cycleLengths.length)
      : 0;
    const durations = records
      .filter((entry) => entry.endDate)
      .map((entry) => dayDifference(parseLocalDate(entry.date), parseLocalDate(entry.endDate)) + 1)
      .filter((days) => days > 0);
    const averageDuration = durations.length
      ? Math.round(durations.reduce((sum, days) => sum + days, 0) / durations.length)
      : 0;
    content.innerHTML = `
      <details class="health-record-entry">
        <summary><span><strong>记录本次生理期</strong><small>点击展开填写</small></span></summary>
        <form class="health-record-form" id="periodRecordForm">
          <div class="form-two-column">
            <div>
              <label class="field-label" for="periodStartDate">开始日期</label>
              <div class="date-input-shell">
                <input class="field-control" id="periodStartDate" name="date" type="date" value="${isoToday()}" required />
              </div>
            </div>
            <div>
              <label class="field-label" for="periodEndDate">结束日期</label>
              <div class="date-input-shell">
                <input class="field-control" id="periodEndDate" name="endDate" type="date" />
              </div>
            </div>
          </div>
          <div class="form-two-column">
            <div>
              <label class="field-label" for="periodFlow">流量</label>
              <select class="field-control" id="periodFlow" name="flow">
                <option>少</option><option selected>中</option><option>多</option>
              </select>
            </div>
            <div>
              <label class="field-label" for="periodSymptoms">症状</label>
              <input class="field-control" id="periodSymptoms" name="symptoms" placeholder="腹痛、头痛、疲劳等" />
            </div>
          </div>
          <div class="form-section">
            <label class="field-label" for="periodNote">备注</label>
            <input class="field-control" id="periodNote" name="note" placeholder="可选" />
          </div>
          <button class="primary-button" type="submit">保存生理期记录</button>
        </form>
      </details>
      <details class="health-history">
        <summary>历史记录（${records.length}）</summary>
        <div class="health-record-list">
          ${records.length ? records
            .map(
              (entry) => `<div class="health-record-item">
                <strong>${entry.date}${entry.endDate ? ` 至 ${entry.endDate}` : ""} · 流量${entry.flow}</strong>
                <span>${entry.symptoms || "无特别症状"}${entry.note ? ` · ${entry.note}` : ""}</span>
                <button type="button" data-delete-period="${entry.id}">删除</button>
              </div>`
            )
            .join("") : `<p class="empty-card">还没有生理期记录</p>`}
        </div>
      </details>
      <details class="health-history period-analysis-details">
        <summary>数据分析</summary>
        <div class="period-analysis-summary">
          <div><span>平均周期</span><strong>${averageCycle || "—"} 天</strong></div>
          <div><span>平均经期</span><strong>${averageDuration || "—"} 天</strong></div>
          <div><span>记录次数</span><strong>${records.length} 次</strong></div>
        </div>
        ${
          cycleLengths.length
            ? `<div class="cycle-chart">${cycleLengths
                .map(
                  (days, index) =>
                    `<div><span style="height:${Math.max(12, Math.min(100, (days / Math.max(...cycleLengths)) * 100))}%"></span><small>第${index + 1}次</small><em>${days}天</em></div>`
                )
                .join("")}</div>
               <p class="panel-note">周期按相邻记录的开始日期计算，仅用于个人趋势观察，不用于诊断。</p>`
            : `<p class="empty-card">至少记录两次月经开始日期后显示周期分析</p>`
        }
      </details>
    `;
    return;
  }

  title.textContent = "训练记录";
  subtitle.textContent = "仅自己可见";
  const records = trainingHistory
    .filter((entry) => entry.memberId === currentUserId)
    .sort((a, b) => b.date.localeCompare(a.date));
  const trainingTypes = [...new Set(records.map((entry) => entry.type).filter(Boolean))];
  const analysisType = trainingTypes[0] || "";
  content.innerHTML = `
    <details class="health-record-entry">
      <summary><span><strong>记录本次训练</strong><small>点击展开填写</small></span></summary>
      <form class="health-record-form" id="trainingHistoryForm">
        <div class="form-two-column">
          <div>
            <label class="field-label" for="historyTrainingDate">训练日期</label>
            <div class="date-input-shell">
              <input class="field-control" id="historyTrainingDate" name="date" type="date" value="${isoToday()}" required />
            </div>
          </div>
          <div>
            <label class="field-label" for="historyTrainingType">训练类型</label>
            <input class="field-control" id="historyTrainingType" name="type" maxlength="30" placeholder="自行填写，例如：胸推" required />
          </div>
        </div>
        <div class="lift-weight-grid">
          <label><span class="field-label-text">重量 kg</span><input class="field-control" name="weight" type="number" min="0" step="0.5" required /></label>
        </div>
        <button class="primary-button" type="submit">保存训练记录</button>
      </form>
    </details>
    <details class="health-history">
      <summary>训练历史（${records.length}）</summary>
      <div class="health-record-list">
        ${records.length ? records
          .map(
            (entry) => `<div class="health-record-item">
              <strong>${entry.date} · ${escapeHtml(entry.type)}</strong>
              <span>重量：${getTrainingEntryWeight(entry) ? `${getTrainingEntryWeight(entry)} kg` : "未填写"}</span>
              <button type="button" data-delete-training-history="${entry.id}">删除</button>
            </div>`
          )
          .join("") : `<p class="empty-card">还没有训练记录</p>`}
      </div>
    </details>
    <details class="health-history training-analysis-details">
      <summary>图表数据分析</summary>
      ${
        trainingTypes.length
          ? `<label class="field-label" for="trainingAnalysisType">选择训练类型</label>
             <select class="field-control" id="trainingAnalysisType" data-training-analysis-type>
               ${trainingTypes.map((type) => `<option value="${escapeHtml(type)}">${escapeHtml(type)}</option>`).join("")}
             </select>
             <div class="training-analysis-content" data-training-analysis-content></div>`
          : `<p class="empty-card">保存至少一条训练记录后显示分析</p>`
      }
    </details>
  `;
  if (analysisType) renderTrainingAnalysis(records, analysisType);
}

function renderTrainingAnalysis(records, trainingType) {
  const container = document.querySelector("[data-training-analysis-content]");
  if (!container) return;
  const filtered = records
    .filter((entry) => entry.type === trainingType)
    .sort((a, b) => a.date.localeCompare(b.date));
  if (!filtered.length) {
    container.innerHTML = `<p class="empty-card">该训练类型暂无重量数据</p>`;
    return;
  }
  const allWeights = filtered
    .map(getTrainingEntryWeight)
    .filter((value) => value > 0);
  const maxWeight = Math.max(1, ...allWeights);
  const latestWeight = getTrainingEntryWeight(filtered.at(-1));
  const average =
    allWeights.length
      ? Math.round((allWeights.reduce((sum, value) => sum + value, 0) / allWeights.length) * 10) / 10
      : 0;

  container.innerHTML = `
    <div class="training-analysis-summary">
      <div><span>训练次数</span><strong>${filtered.length}</strong></div>
      <div><span>最新重量</span><strong>${latestWeight || "—"} kg</strong></div>
      <div><span>平均重量</span><strong>${average || "—"} kg</strong></div>
    </div>
    <div class="training-chart">
      ${filtered
        .map((entry) => {
          const weight = getTrainingEntryWeight(entry);
          const height = weight > 0 ? Math.max(8, (weight / maxWeight) * 100) : 0;
          return `<div class="training-chart-column">
            <div class="training-bars">
              <span style="height:${height}%" title="重量：${weight || "未填"} kg"></span>
            </div>
            <small>${formatDateShort(entry.date)}</small>
          </div>`;
        })
        .join("")}
    </div>
  `;
}

function getTrainingEntryWeight(entry) {
  if (!entry) return 0;
  return Number(entry.weight || entry.weight1 || 0);
}

function getOverallDeviation() {
  const goal = getGoal(currentUserId);
  const currentWeight = getLatestWeight(currentUserId);
  const deviation = getPlanDeviation(goal, currentWeight);
  return {
    deviation,
    memberName: getMemberName(currentUserId)
  };
}

function updateGoalCardProgress(memberId) {
  const progress = getGoalProgress(getGoal(memberId), getLatestWeight(memberId));
  const card = document.querySelector(`[data-goal-card="${memberId}"]`);
  if (!card) return;
  card.querySelector("header b").textContent = `${progress}%`;
  card.querySelector(".goal-progress span").style.width = `${progress}%`;
}

function saveGoalDraft() {
  const previousGoal = getGoal(currentUserId);
  const draft = goalDrafts[currentUserId] || previousGoal;
  if (
    !draft.startDate ||
    !draft.startWeight ||
    !draft.targetDate ||
    !draft.targetWeight
  ) {
    showToast("请完整填写起始日期、起始体重、目标日期和目标体重");
    return;
  }
  if (new Date(draft.targetDate) <= new Date(draft.startDate)) {
    showToast("目标日期必须晚于起始日期");
    return;
  }
  const nextGoal = {
    ...previousGoal,
    ...draft,
    types: ["weight"]
  };
  const previousRecommendation = calculateCalorieTarget(currentUserId, previousGoal);
  const recommendation = calculateCalorieTarget(currentUserId, nextGoal);
  const followsRecommendation =
    !Number(previousGoal.calorieTarget) ||
    Number(previousGoal.calorieTarget) === previousRecommendation ||
    Number(previousGoal.calorieTarget) === Number(previousGoal.recommendedCalorieTarget);
  if (followsRecommendation && recommendation) {
    nextGoal.calorieTarget = recommendation;
  }
  nextGoal.recommendedCalorieTarget = recommendation;
  goals[currentUserId] = nextGoal;
  saveObject(STORAGE.goals, goals);
  delete goalDrafts[currentUserId];
  renderMyPage();
  renderNextWeekPreview();
  showToast("目标已保存");
}

function refreshGoalRecommendation(memberId) {
  if (memberId !== currentUserId) return;
  const draft = goalDrafts[memberId] || getGoal(memberId);
  const recommendation = calculateCalorieTarget(memberId, draft);
  const summary = document.querySelector(".goal-calorie-summary small");
  const calorieInput = document.querySelector('[data-goal-field="calorieTarget"]');
  if (summary) {
    summary.textContent = getCalorieRecommendationLabel(memberId, draft);
  }
  if (calorieInput) calorieInput.placeholder = recommendation || "";
}

function updateOverallDeviation() {
  const result = getOverallDeviation();
  if (!result.deviation) {
    document.querySelector("#overallDeviation").textContent = "—";
    document.querySelector("#overallDeviationDetail").textContent =
      `${result.memberName}：请完整填写起始日期、起始体重、目标日期和目标体重，并在打卡中记录体重。`;
    return;
  }
  const gap = result.deviation.gap;
  document.querySelector("#overallDeviation").textContent =
    gap > 0 ? `落后 ${gap}%` : gap < 0 ? `领先 ${Math.abs(gap)}%` : "符合计划";
  document.querySelector("#overallDeviationDetail").textContent =
    `${result.memberName}：按目标日期计算，预期进度 ${result.deviation.expected}%，实际进度 ${result.deviation.actual}%。`;
}

function openLogDialog() {
  renderMemberNames();
  const form = document.querySelector("#logForm");
  form.reset();
  const latest = logs
    .filter((entry) => entry.date === isoToday() && entry.personId === currentUserId)
    .sort((a, b) => b.createdAt - a.createdAt)[0];
  const goal = getGoal(currentUserId);
  const currentWeight = getLatestWeight(currentUserId);
  document.querySelector("#checkinCurrentUser").innerHTML =
    `${getAvatarMarkup(currentUserId)} <strong>${escapeHtml(getMemberName(currentUserId))}</strong>`;
  document.querySelector("#checkinGoalHint").innerHTML = `
    <strong>${escapeHtml(getMemberName(currentUserId))}的体重目标</strong>
    <span>${goal.startWeight || "—"} kg → ${goal.targetWeight || "—"} kg${goal.targetDate ? ` · ${goal.targetDate}` : ""}</span>
    <em>当前：${currentWeight || "尚未记录"} kg</em>
  `;
  document.querySelector("#calorieTarget").value =
    goal.calorieTarget || calculateCalorieTarget(currentUserId) || latest?.calorieTarget || "";
  document.querySelector("#calorieIntake").value = latest?.calories || "";
  document.querySelector("#checkinWeight").value = latest?.weight || "";
  document.querySelector("#hungerRange").value = "3";
  document.querySelector("#energyRange").value = "3";
  document.querySelector("#hungerValue").textContent = "3";
  document.querySelector("#energyValue").textContent = "3";
  updateCalorieProgress();
  document.querySelector("#logDialog").showModal();
}

function updateCalorieProgress() {
  const targetValue = Number(document.querySelector("#calorieTarget")?.value || 0);
  const intakeValue = Number(document.querySelector("#calorieIntake")?.value || 0);
  const percent = targetValue ? Math.round((intakeValue / targetValue) * 100) : 0;
  document.querySelector("#calorieProgressText").textContent =
    targetValue
      ? `${intakeValue || 0} / ${targetValue} kcal · ${percent}%`
      : "未设置目标";
  const bar = document.querySelector("#calorieProgressBar");
  bar.style.width = `${Math.min(100, Math.max(0, percent))}%`;
  bar.classList.toggle("over", percent > 100);
}

function formatRelativeTime(timestamp) {
  const minutes = Math.max(0, Math.floor((Date.now() - timestamp) / 60000));
  if (minutes < 1) return "刚刚";
  if (minutes < 60) return `${minutes} 分钟前`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} 小时前`;
  return `${Math.floor(hours / 24)} 天前`;
}

function openEmergencyDialog(sourceId = null) {
  renderMemberNames();
  emergencyEditSourceId = sourceId;
  const source = sourceId ? emergencyNotices.find((item) => item.id === sourceId) : null;
  document.querySelector("#emergencyMessage").value = source?.message || "";
  document.querySelector("#emergencyDialog").showModal();
}

function handleEmergencySubmit(event) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = String(data.get("message") || "").trim();
  if (!message) {
    showToast("请输入通知内容");
    return;
  }
  emergencyNotices.push({
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    senderId: currentUserId,
    recipientId: currentUserId === "a" ? "b" : "a",
    message,
    completed: false,
    completionNote: "",
    updates: [],
    createdAt: Date.now()
  });
  persistEmergencyNotices();
  document.querySelector("#emergencyDialog").close();
  emergencyEditSourceId = null;
  renderActiveEmergency();
  showToast("紧急通知已发出");
}

function persistEmergencyNotices() {
  saveArray(STORAGE.emergency, emergencyNotices);
  if (window.BroadcastChannel) {
    const channel = new BroadcastChannel("diet-emergency-sync");
    channel.postMessage(emergencyNotices);
    channel.close();
  }
}

function renderActiveEmergency() {
  const active =
    emergencyNotices
      .slice()
      .sort((a, b) => b.createdAt - a.createdAt)
      .find((entry) => !entry.completed) ||
    emergencyNotices
      .slice()
      .sort((a, b) => b.createdAt - a.createdAt)
      .find((entry) => entry.completed);
  const container = document.querySelector("#activeEmergency");
  if (!active) {
    container.innerHTML = "";
    renderEmergencyHistory();
    return;
  }

  container.innerHTML = `
    <article class="emergency-item ${active.completed ? "completed" : ""}">
      <div class="emergency-people">
        ${getAvatarMarkup(active.senderId)}
        <div>
          <strong>${escapeHtml(getMemberName(active.senderId))}</strong>
          <span>${new Intl.DateTimeFormat("zh-CN", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date(active.createdAt))} · ${formatRelativeTime(active.createdAt)}</span>
        </div>
      </div>
      <p class="emergency-message from-initiator">${escapeHtml(active.message)}</p>
      <div class="emergency-updates">
        ${(active.updates || [])
          .map(
            (update) => `
              <p class="emergency-message emergency-update-message ${update.authorId === active.senderId ? "from-initiator" : "from-other"}">${escapeHtml(update.text)}</p>
            `
          )
          .join("")}
      </div>
      ${
        active.completed
          ? `<div class="emergency-done">已完成${active.completionNote ? `：${escapeHtml(active.completionNote)}` : ""}</div>`
          : `<div class="emergency-action-row">
               <input class="emergency-action-input" type="text" maxlength="100" placeholder="补充进度或备注" data-emergency-update="${active.id}" />
               <button class="emergency-action-button update" type="button" data-add-emergency-update="${active.id}">补充</button>
             </div>
             <div class="emergency-action-row">
               <input class="emergency-action-input" type="text" maxlength="80" placeholder="完成后备注，可选" data-emergency-note="${active.id}" />
               <button class="emergency-action-button complete" type="button" data-complete-emergency="${active.id}">完成</button>
             </div>`
      }
    </article>
  `;
  renderEmergencyHistory();
}

function renderEmergencyHistory() {
  const list = document.querySelector("#emergencyHistoryList");
  const history = emergencyNotices.slice().sort((a, b) => b.createdAt - a.createdAt);
  if (!history.length) {
    list.innerHTML = `<p class="emergency-history-empty">暂无历史通知</p>`;
    return;
  }
  list.innerHTML = history
    .map(
      (entry) => `
        <article class="emergency-history-item">
          <div>
            <strong>${escapeHtml(getMemberName(entry.senderId))}</strong>
            <span>${new Intl.DateTimeFormat("zh-CN", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date(entry.createdAt))} · ${formatRelativeTime(entry.createdAt)}</span>
            <p>${escapeHtml(entry.message)}</p>
          </div>
          <div class="history-actions">
            <button type="button" data-repeat-emergency="${entry.id}">重发</button>
            <button type="button" data-edit-emergency="${entry.id}">修改后再发</button>
            <button type="button" data-delete-emergency="${entry.id}">删除</button>
          </div>
        </article>
      `
    )
    .join("");
}

function addEmergencyUpdate(id) {
  const entry = emergencyNotices.find((item) => item.id === id);
  if (!entry) return;
  const text = document.querySelector(`[data-emergency-update="${id}"]`)?.value.trim() || "";
  if (!text) {
    showToast("请输入补充内容");
    return;
  }
  entry.updates ||= [];
  entry.updates.push({ authorId: currentUserId, text, createdAt: Date.now() });
  persistEmergencyNotices();
  renderActiveEmergency();
  showToast("进度已补充");
}

function repeatEmergency(id, forceEdit = false) {
  const source = emergencyNotices.find((item) => item.id === id);
  if (!source) return;
  if (forceEdit) {
    openEmergencyDialog(id);
    return;
  }
  emergencyNotices.push({
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    senderId: currentUserId,
    recipientId: currentUserId === "a" ? "b" : "a",
    message: source.message,
    completed: false,
    completionNote: "",
    updates: [],
    createdAt: Date.now()
  });
  persistEmergencyNotices();
  renderActiveEmergency();
  showToast("通知已重发");
}

function deleteEmergency(id) {
  if (!window.confirm("确定删除这条历史通知吗？")) return;
  emergencyNotices = emergencyNotices.filter((item) => item.id !== id);
  persistEmergencyNotices();
  renderActiveEmergency();
  showToast("历史通知已删除");
}

function completeEmergency(id) {
  const entry = emergencyNotices.find((item) => item.id === id);
  if (!entry) return;
  const note = document.querySelector(`[data-emergency-note="${id}"]`)?.value.trim() || "";
  entry.completed = true;
  entry.completedBy = currentUserId;
  entry.completionNote = note;
  entry.completedAt = Date.now();
  persistEmergencyNotices();
  renderActiveEmergency();
  showToast("通知已标记完成");
}

function switchScreen(screen) {
  currentScreen = screen;
  if (screen === "home") renderToday();
  document.querySelectorAll(".screen").forEach((section) => {
    section.classList.toggle("active", section.dataset.screen === screen);
  });
  document.querySelectorAll(".nav-button").forEach((button) => {
    const active = button.dataset.jump === screen;
    button.classList.toggle("active", active);
    if (active) {
      button.setAttribute("aria-current", "page");
    } else {
      button.removeAttribute("aria-current");
    }
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
  history.replaceState(null, "", `#${screen}`);
}

function selectMenuIndex(index) {
  selectedMenuIndex = index;
  renderMenu();
}

function armShoppingReset(button) {
  if (!resetShoppingArmed) {
    resetShoppingArmed = true;
    button.textContent = "再点一次清空";
    window.clearTimeout(resetTimer);
    resetTimer = window.setTimeout(() => {
      resetShoppingArmed = false;
      button.textContent = "清空数量";
    }, 3000);
    return;
  }

  Object.keys(shoppingProgress).forEach((id) => {
    shoppingProgress[id].quantity = 0;
  });
  saveObject(STORAGE.shoppingProgress, shoppingProgress);
  renderShopping();
  resetShoppingArmed = false;
  window.clearTimeout(resetTimer);
  button.textContent = "清空数量";
  renderStats();
  renderMyPage();
  showToast("采购数量已清空");
}

function handleLogSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const personId = currentUserId;
  const calorieTarget = Number(data.get("calorieTarget")) || 0;
  const entry = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    date: isoToday(),
    personId,
    personName: getMemberName(personId),
    meals: data.getAll("meals"),
    hunger: Number(data.get("hunger")),
    energy: Number(data.get("energy")),
    water: String(data.get("water") || "").trim(),
    sleep: String(data.get("sleep") || "").trim(),
    weight: Number(data.get("weight")) || 0,
    calories: Number(data.get("calories")) || 0,
    calorieTarget,
    createdAt: Date.now()
  };

  logs.push(entry);
  saveArray(STORAGE.logs, logs);
  document.querySelector("#logDialog").close();
  renderToday();
  renderStats();
  renderMyPage();
  updateTopStatus();
  form.reset();
  document.querySelector("#hungerRange").value = "3";
  document.querySelector("#energyRange").value = "3";
  document.querySelector("#hungerValue").textContent = "3";
  document.querySelector("#energyValue").textContent = "3";
  showToast("今日打卡已保存");
}

document.addEventListener("click", (event) => {
  const themeButton = event.target.closest("button[data-theme]");
  if (themeButton) {
    themes[currentUserId] = themeButton.dataset.theme;
    saveObject(STORAGE.themes, themes);
    applyTheme();
    return;
  }

  const jumpButton = event.target.closest("[data-jump]");
  if (jumpButton) {
    switchScreen(jumpButton.dataset.jump);
    return;
  }

  const dayTab = event.target.closest("[data-menu-index]");
  if (dayTab) {
    selectMenuIndex(Number(dayTab.dataset.menuIndex));
    return;
  }

  const trainingTypeButton = event.target.closest("[data-training-type]");
  if (trainingTypeButton) {
    setTrainingType(trainingTypeButton.dataset.trainingType);
    return;
  }

  if (event.target.closest("#saveGoalSettings")) {
    saveGoalDraft();
    return;
  }

  const feedbackButton = event.target.closest("[data-feedback]");
  if (feedbackButton) {
    const menuItemId = feedbackButton.dataset.menuItem;
    const value = feedbackButton.dataset.feedback;
    dishFeedback[currentUserId] ||= {};
    if (dishFeedback[currentUserId][menuItemId] === value) {
      delete dishFeedback[currentUserId][menuItemId];
    } else {
      dishFeedback[currentUserId][menuItemId] = value;
    }
    saveObject(STORAGE.feedback, dishFeedback);
    renderMenu();
    const message =
      value === "toomuch"
        ? "已记录“太麻烦”，后续会使用简化方案"
        : value === "dislike"
          ? "已记录“不太想吃”，后续会优先替换"
          : "菜品反馈已保存";
    showToast(message);
    return;
  }

  const toggleOutsideButton = event.target.closest("[data-toggle-outside]");
  if (toggleOutsideButton) {
    toggleOutsideMeal(toggleOutsideButton.dataset.toggleOutside);
    return;
  }

  const deleteOutsideButton = event.target.closest("[data-delete-outside]");
  if (deleteOutsideButton) {
    deleteOutsideMeal(deleteOutsideButton.dataset.deleteOutside);
    return;
  }

  const completeEmergencyButton = event.target.closest("[data-complete-emergency]");
  if (completeEmergencyButton) {
    completeEmergency(completeEmergencyButton.dataset.completeEmergency);
    return;
  }

  const addEmergencyUpdateButton = event.target.closest("[data-add-emergency-update]");
  if (addEmergencyUpdateButton) {
    addEmergencyUpdate(addEmergencyUpdateButton.dataset.addEmergencyUpdate);
    return;
  }

  const repeatEmergencyButton = event.target.closest("[data-repeat-emergency]");
  if (repeatEmergencyButton) {
    repeatEmergency(repeatEmergencyButton.dataset.repeatEmergency, false);
    return;
  }

  const editEmergencyButton = event.target.closest("[data-edit-emergency]");
  if (editEmergencyButton) {
    repeatEmergency(editEmergencyButton.dataset.editEmergency, true);
    return;
  }

  const deleteEmergencyButton = event.target.closest("[data-delete-emergency]");
  if (deleteEmergencyButton) {
    deleteEmergency(deleteEmergencyButton.dataset.deleteEmergency);
  }

  const deletePeriodButton = event.target.closest("[data-delete-period]");
  if (deletePeriodButton) {
    periodRecords = periodRecords.filter(
      (entry) => entry.id !== deletePeriodButton.dataset.deletePeriod
    );
    saveArray(STORAGE.periodRecords, periodRecords);
    renderMyPage();
    return;
  }

  const deleteTrainingHistoryButton = event.target.closest("[data-delete-training-history]");
  if (deleteTrainingHistoryButton) {
    trainingHistory = trainingHistory.filter(
      (entry) => entry.id !== deleteTrainingHistoryButton.dataset.deleteTrainingHistory
    );
    saveArray(STORAGE.trainingHistory, trainingHistory);
    renderMyPage();
  }
});

document.addEventListener("submit", (event) => {
  if (event.target.id === "periodRecordForm") {
    event.preventDefault();
    const data = new FormData(event.target);
    const date = data.get("date");
    const endDate = data.get("endDate");
    if (endDate && endDate < date) {
      showToast("结束日期不能早于开始日期");
      return;
    }
    periodRecords.push({
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      memberId: currentUserId,
      date,
      endDate,
      flow: data.get("flow"),
      symptoms: String(data.get("symptoms") || "").trim(),
      note: String(data.get("note") || "").trim(),
      createdAt: Date.now()
    });
    saveArray(STORAGE.periodRecords, periodRecords);
    renderMyPage();
    showToast("生理期记录已保存");
  }

  if (event.target.id === "trainingHistoryForm") {
    event.preventDefault();
    const data = new FormData(event.target);
    trainingHistory.push({
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      memberId: currentUserId,
      date: data.get("date"),
      type: data.get("type"),
      weight: Number(data.get("weight")) || 0,
      createdAt: Date.now()
    });
    saveArray(STORAGE.trainingHistory, trainingHistory);
    renderMyPage();
    showToast("训练记录已保存");
  }
});

document.addEventListener("input", (event) => {
  if (event.target.matches("[data-goal-field]")) {
    const memberId = event.target.dataset.member;
    const field = event.target.dataset.goalField;
    goalDrafts[memberId] ||= { ...getGoal(memberId) };
    goalDrafts[memberId][field] = event.target.value;
    refreshGoalRecommendation(memberId);
    return;
  }

  if (event.target.matches("[data-profile-detail]")) {
    profileDetails[currentUserId] ||= { ...getProfileDetails(currentUserId) };
    profileDetails[currentUserId][event.target.dataset.profileDetail] = event.target.value;
    saveObject(STORAGE.profileDetails, profileDetails);
    renderMyPage();
    return;
  }

  if (event.target.matches("[data-training-analysis-type]")) {
    const records = trainingHistory.filter((entry) => entry.memberId === currentUserId);
    renderTrainingAnalysis(records, event.target.value);
    return;
  }

  if (event.target.matches("[data-shopping-quantity]")) {
    const itemId = event.target.dataset.shoppingQuantity;
    const item = shoppingGroups.flatMap((group) => group.items).find((entry) => entry.id === itemId);
    if (!item) return;
    shoppingProgress[itemId] ||= {};
    shoppingProgress[itemId].quantity = Math.max(0, Number(event.target.value) || 0);
    saveObject(STORAGE.shoppingProgress, shoppingProgress);
    const percent = Math.round(Math.min(100, (shoppingProgress[itemId].quantity / item.target) * 100));
    document.querySelector(`[data-shopping-percent="${itemId}"]`).textContent = `${percent}%`;
    document.querySelector(`[data-shopping-bar="${itemId}"]`).style.width = `${percent}%`;
    const reasonControl = document.querySelector(`[data-deviation-control="${itemId}"]`);
    if (reasonControl) reasonControl.hidden = shoppingProgress[itemId].quantity <= 0;
    const suggestedReason = getSuggestedDeviationReason({
      ...item,
      quantity: shoppingProgress[itemId].quantity,
      substitute: shoppingProgress[itemId].substitute || ""
    });
    const suggestedLabel =
      deviationReasonOptions.find((option) => option.value === suggestedReason)?.label || "";
    const suggestionElement = document.querySelector(`[data-reason-suggestion="${itemId}"]`);
    if (suggestionElement) {
      suggestionElement.hidden = shoppingProgress[itemId].quantity <= 0 || !suggestedLabel;
      suggestionElement.textContent = suggestedLabel
        ? `系统建议：${suggestedLabel}；也可自行选择其他原因`
        : "";
    }
    updateShoppingProgress();
    renderStats();
    renderPurchaseAnalysis();
    renderNextWeekPreview();
    updateOverallDeviation();
  }
});

document.addEventListener("change", (event) => {
  if (event.target.matches("[data-shopping-substitute]")) {
    const itemId = event.target.dataset.shoppingSubstitute;
    shoppingProgress[itemId] ||= { quantity: 0 };
    shoppingProgress[itemId].substitute = event.target.value;
    saveObject(STORAGE.shoppingProgress, shoppingProgress);
    renderShopping();
    renderStats();
    updateOverallDeviation();
    return;
  }

  if (event.target.matches("[data-shopping-reason]")) {
    const itemId = event.target.dataset.shoppingReason;
    shoppingProgress[itemId] ||= { quantity: 0 };
    shoppingProgress[itemId].reason = event.target.value;
    saveObject(STORAGE.shoppingProgress, shoppingProgress);
    renderPurchaseAnalysis();
    renderNextWeekPreview();
    return;
  }

  if (event.target.matches("[data-goal-field]")) {
    const memberId = event.target.dataset.member;
    const field = event.target.dataset.goalField;
    goalDrafts[memberId] ||= { ...getGoal(memberId) };
    goalDrafts[memberId][field] = event.target.value;
    refreshGoalRecommendation(memberId);
    return;
  }

  if (event.target.matches("[data-profile-name]")) {
    const memberId = event.target.dataset.profileName;
    const name = event.target.value.trim();
    if (!name) {
      showToast("昵称不能为空");
      renderMyPage();
      return;
    }
    applyMemberNames(
      memberId === "a" ? name : members.a,
      memberId === "b" ? name : members.b
    );
    return;
  }

  if (event.target.matches("[data-avatar-input]")) {
    handleAvatarUpload(event.target.dataset.avatarInput, event.target.files?.[0]);
  }
});

document.querySelector("#calorieTarget").addEventListener("input", updateCalorieProgress);
document.querySelector("#calorieIntake").addEventListener("input", updateCalorieProgress);

function handleAvatarUpload(memberId, file) {
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    showToast("请选择图片文件");
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 128;
      canvas.height = 128;
      const context = canvas.getContext("2d");
      const side = Math.min(image.width, image.height);
      context.drawImage(
        image,
        (image.width - side) / 2,
        (image.height - side) / 2,
        side,
        side,
        0,
        0,
        128,
        128
      );
      avatars[memberId] = canvas.toDataURL("image/jpeg", 0.82);
      saveObject(STORAGE.avatars, avatars);
      renderMyPage();
      renderActiveEmergency();
      showToast("头像已更新");
    };
    image.src = reader.result;
  };
  reader.readAsDataURL(file);
}

document.querySelector("#resetShopping").addEventListener("click", (event) => {
  armShoppingReset(event.currentTarget);
});

document.querySelector("#openOutsideDialog").addEventListener("click", openOutsideDialog);
document.querySelector("#cancelOutsideDialog").addEventListener("click", () => {
  document.querySelector("#outsideDialog").close();
});
document.querySelector("#outsideDialog").addEventListener("click", (event) => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});
document.querySelector("#outsideForm").addEventListener("submit", handleOutsideSubmit);
document.querySelector("#openLogDialog").addEventListener("click", openLogDialog);
document.querySelector("#cancelLogDialog").addEventListener("click", () => {
  document.querySelector("#logDialog").close();
});
document.querySelector("#logDialog").addEventListener("click", (event) => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});
document.querySelector("#logForm").addEventListener("submit", handleLogSubmit);
document.querySelector("#openEmergencyDialog").addEventListener("click", openEmergencyDialog);
document.querySelector("#cancelEmergencyDialog").addEventListener("click", () => {
  document.querySelector("#emergencyDialog").close();
});
document.querySelector("#emergencyDialog").addEventListener("click", (event) => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});
document.querySelector("#emergencyForm").addEventListener("submit", handleEmergencySubmit);
document.querySelector("#toggleHistory").addEventListener("click", (event) => {
  historyVisible = !historyVisible;
  event.currentTarget.textContent = historyVisible ? "收起历史数据" : "查看历史数据";
  renderHistory();
});

document.querySelector("#hungerRange").addEventListener("input", (event) => {
  document.querySelector("#hungerValue").textContent = event.target.value;
});

document.querySelector("#energyRange").addEventListener("input", (event) => {
  document.querySelector("#energyValue").textContent = event.target.value;
});

document.querySelector("#showLogin").addEventListener("click", () => setAuthMode("login"));
document.querySelector("#showRegister").addEventListener("click", () => setAuthMode("register"));
document.querySelector("#loginForm").addEventListener("submit", loginAccountByForm);
document.querySelector("#registerForm").addEventListener("submit", registerAccount);
document.querySelector("#logoutButton").addEventListener("click", logoutAccount);

const initialScreen = location.hash.replace("#", "");
if (["home", "menu", "shopping", "stats", "my"].includes(initialScreen)) {
  currentScreen = initialScreen;
}

setupInstallExperience();
registerServiceWorker();

if (currentAccount) {
  showAppScreen();
  renderAllForCurrentUser();
  switchScreen(currentScreen);
} else {
  showAuthScreen();
}

if (window.BroadcastChannel) {
  const emergencyChannel = new BroadcastChannel("diet-emergency-sync");
  emergencyChannel.addEventListener("message", (event) => {
    if (!Array.isArray(event.data)) return;
    emergencyNotices = event.data;
    saveArray(STORAGE.emergency, emergencyNotices);
    renderActiveEmergency();
  });
}

window.addEventListener("storage", (event) => {
  if (event.key === STORAGE.emergency) {
    emergencyNotices = loadArray(STORAGE.emergency);
    renderActiveEmergency();
  }
});

window.setInterval(() => {
  renderActiveEmergency();
  if (currentScreen === "home" && currentAccount) renderToday();
}, 60000);
