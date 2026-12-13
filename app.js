const CYCLE_EPOCH = new Date(2024, 0, 1);
const STORAGE = {
  shopping: "diet-mobile-shopping-v1",
  prep: "diet-mobile-prep-v1",
  logs: "diet-mobile-logs-v1",
  installDismissed: "diet-mobile-install-dismissed-v1",
  members: "diet-mobile-members-v1",
  training: "diet-mobile-training-v1",
  outsideMeals: "diet-mobile-outside-meals-v1",
  feedback: "diet-mobile-dish-feedback-v1",
  trackingStart: "diet-mobile-tracking-start-v1",
  todo: "diet-mobile-todo-v1"
};

const DEFAULT_MEMBERS = { a: "我", b: "女朋友" };

const feedbackOptions = [
  { value: "like", label: "喜欢" },
  { value: "okay", label: "一般" },
  { value: "toomuch", label: "太麻烦" },
  { value: "dislike", label: "不太想吃" }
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
      "鸡蛋 30 个",
      "去皮鸡腿肉 800 g",
      "鸡胸肉 300–400 g",
      "瘦牛肉 600–700 g",
      "猪里脊 600–700 g",
      "白身鱼或冷冻鱼排 1.4 kg",
      "虾或冷冻虾仁 300–400 g",
      "豆腐 5 盒（每盒约 300–350 g）",
      "无糖豆浆 2 L",
      "冷冻毛豆 500 g"
    ]
  },
  {
    title: "奶类",
    items: ["纯牛奶 3 L", "无糖原味酸奶 1.5 kg"]
  },
  {
    title: "主食和杂粮",
    items: [
      "糙米或杂粮米 1 kg",
      "白米 1 kg",
      "燕麦片 500 g",
      "荞麦面 300–400 g",
      "红薯 1.5 kg",
      "土豆 1 kg",
      "玉米 8 根"
    ]
  },
  {
    title: "蔬菜",
    items: [
      "西兰花约 800 g",
      "菜花 1 个",
      "菠菜、油麦菜或小白菜 700 g",
      "生菜 1 棵",
      "卷心菜或紫甘蓝 1 kg",
      "西红柿 1.3 kg",
      "彩椒 800 g",
      "黄瓜 3–4 根",
      "西葫芦 2 个",
      "胡萝卜 700 g",
      "洋葱 3–4 个",
      "蘑菇、香菇或金针菇 700 g"
    ]
  },
  {
    title: "水果",
    items: [
      "香蕉 8 根",
      "苹果 3–4 个",
      "橙子或橘子 4–6 个",
      "猕猴桃 4 个",
      "梨 2–3 个",
      "草莓或蓝莓 300–500 g",
      "葡萄 500 g"
    ]
  },
  {
    title: "坚果、种子和油",
    items: [
      "核桃 150–200 g",
      "杏仁 100–150 g",
      "芝麻 50 g",
      "无糖花生酱或芝麻酱 1 小瓶",
      "橄榄油、菜籽油或花生油 500 ml"
    ]
  },
  {
    title: "调味品",
    items: [
      "大蒜",
      "葱",
      "辣椒",
      "黑胡椒或白胡椒",
      "孜然、咖喱粉或辣椒粉",
      "醋",
      "柠檬 3–4 个",
      "蚝油 1 小瓶",
      "盐"
    ]
  },
  {
    title: "省时备用",
    items: ["冷冻蔬菜 1–2 袋", "即食燕麦（家中无普通燕麦时购买）"]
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
let shoppingChecked = new Set(loadArray(STORAGE.shopping));
let todoChecked = new Set(loadArray(getTodoStorageKey()));
let outsideMeals = loadArray(STORAGE.outsideMeals);
let dishFeedback = loadObject(STORAGE.feedback);
let members = loadMembers();
let trainingRecords = loadObject(STORAGE.training);
let trainingMemberId = "a";
let resetShoppingArmed = false;
let resetTimer;
let toastTimer;
let deferredInstallPrompt = null;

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

function getTodoStorageKey() {
  return `${STORAGE.todo}-${isoToday()}`;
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
  const entries = logs.filter((entry) => entry.date === yesterday);
  if (entries.length === 0) return "未记录";

  const memberMeals = new Map();
  entries.forEach((entry) => {
    const key = entry.personId || entry.personName || entry.person || "member";
    if (!memberMeals.has(key)) memberMeals.set(key, new Set());
    const mealSet = memberMeals.get(key);
    entry.meals
      .filter((meal) => ["早餐", "午餐", "晚餐"].includes(meal))
      .forEach((meal) => mealSet.add(meal));
  });

  const completed = [...memberMeals.values()].reduce(
    (sum, meals) => sum + Math.min(3, meals.size),
    0
  );
  const expected = memberMeals.size * 3;
  return `${completed} / ${expected} 餐`;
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

function saveArray(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    showToast("当前浏览器不允许本地保存");
  }
}

function saveObject(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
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
  const feedback = dishFeedback[menuItemId];
  const needsSimplification = feedback === "toomuch" || feedback === "dislike";
  const sourceMeal = menu[mealKey];

  if (!needsSimplification) {
    return {
      ...sourceMeal,
      menuItemId,
      feedback,
      simplified: false
    };
  }

  return {
    ...simpleAlternatives[mealKey],
    menuItemId,
    feedback,
    simplified: true,
    originalTitle: sourceMeal.title,
    weekLabel: `第 ${weekIndex + 1} 周`
  };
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
  document.querySelector("#memberANameInput").value = members.a;
  document.querySelector("#memberBNameInput").value = members.b;
  document.querySelector("#logMemberAName").textContent = members.a;
  document.querySelector("#logMemberBName").textContent = members.b;
  document.querySelector("#portionMemberAName").textContent = members.a;
  document.querySelector("#portionMemberBName").textContent = members.b;

  document.querySelector("#trainingMemberTabs").innerHTML = ["a", "b"]
    .map(
      (memberId) => `
        <button
          class="member-tab ${trainingMemberId === memberId ? "active" : ""}"
          type="button"
          data-training-member="${memberId}"
          aria-pressed="${trainingMemberId === memberId}"
        >${escapeHtml(getMemberName(memberId))}</button>
      `
    )
    .join("");

  document.querySelector("#outsideMember").innerHTML = ["a", "b"]
    .map(
      (memberId) =>
        `<option value="${memberId}">${escapeHtml(getMemberName(memberId))}</option>`
    )
    .join("");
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
  renderMemberNames();
  renderTraining();
  renderOutsideMeals();
  renderToday();
  renderLogs();
  renderMenu();
  showToast("成员名称已更新");
  return true;
}

function saveMemberNames() {
  applyMemberNames(
    document.querySelector("#memberANameInput").value,
    document.querySelector("#memberBNameInput").value
  );
}

function openMemberDialog() {
  document.querySelector("#memberADialogInput").value = members.a;
  document.querySelector("#memberBDialogInput").value = members.b;
  document.querySelector("#memberDialog").showModal();
}

function saveMemberNamesFromDialog() {
  const saved = applyMemberNames(
    document.querySelector("#memberADialogInput").value,
    document.querySelector("#memberBDialogInput").value
  );
  if (saved) document.querySelector("#memberDialog").close();
}

function getTrainingAdvice(memberId, training) {
  const memberName = getMemberName(memberId);
  const isStrength = training.strength;
  const isCardio = training.cardio;
  const now = new Date();
  const minutes = now.getHours() * 60 + now.getMinutes();
  const strengthAmount = memberId === "a" ? "100–150 g 熟主食" : "50–100 g 熟主食";

  if (!isStrength && !isCardio) {
    return `${memberName}今天按休息日执行标准份量，不需要额外训练加餐。`;
  }

  if (isStrength && isCardio) {
    return `${memberName}今天力量和有氧都训练：只增加一次训练加餐，约 ${strengthAmount}，不要重复加两份。训练前后正常吃正餐并补水。`;
  }

  if (isStrength) {
    if (minutes < 8 * 60) {
      return `${memberName}早餐前力量训练：先吃半根到一根香蕉，08:00 正常早餐；当天主食可比标准份量增加 ${strengthAmount}。`;
    }
    if (minutes < 18 * 60 + 30) {
      return `${memberName}力量训练日：当天主食增加 ${strengthAmount}；训练前 1–3 小时正常吃主食，训练后吃下一餐。`;
    }
    return `${memberName}晚餐后力量训练：18:30 晚餐正常吃主食，训练后按饥饿补充牛奶、豆浆或一份水果。`;
  }

  return `${memberName}有氧训练日：正常吃下一餐并补水；训练超过约 60 分钟或出汗明显时，可加一份水果或少量主食。`;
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
  const planningDate = getPlanningDateIso();
  const training = getTrainingFor(planningDate, trainingMemberId);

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
    trainingMemberId,
    training
  );
  updateMenuTrainingAdjustment();
}

function setTrainingType(type) {
  const planningDate = getPlanningDateIso();
  const existing = getTrainingFor(planningDate, trainingMemberId);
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
  trainingRecords[planningDate][trainingMemberId] = next;
  saveObject(STORAGE.training, trainingRecords);
  renderTraining();
  renderToday();
  renderMenu();
  showToast(`${getMemberName(trainingMemberId)}的训练安排已更新`);
}

function updateMenuTrainingAdjustment() {
  const adjustment = document.querySelector("#menuTrainingAdjustment");
  const selectedMenu = getWeekMenu(selectedMenuIndex);
  const planningDate = getPlanningDateIso();
  if (selectedMenu.date !== planningDate) {
    adjustment.hidden = true;
    return;
  }

  const training = getTrainingFor(planningDate, trainingMemberId);
  if (!training.strength && !training.cardio) {
    adjustment.hidden = true;
    return;
  }

  const types = [training.strength ? "力量" : "", training.cardio ? "有氧" : ""]
    .filter(Boolean)
    .join(" + ");
  adjustment.innerHTML = `
    <strong>${escapeHtml(getMemberName(trainingMemberId))}今天：${types}</strong>
    <p>${escapeHtml(getTrainingAdvice(trainingMemberId, training))}</p>
  `;
  adjustment.hidden = false;
}

function renderOutsideMeals() {
  const weekEntries = getWeekOutsideMeals();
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
    memberId: data.get("memberId"),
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
  showToast(entry.completed ? "外餐已标记完成" : "外餐已恢复为计划中");
}

function deleteOutsideMeal(id) {
  outsideMeals = outsideMeals.filter((item) => item.id !== id);
  saveArray(STORAGE.outsideMeals, outsideMeals);
  renderOutsideMeals();
  renderToday();
  renderMenu();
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
  const weekDayIndex = getCurrentWeekDayIndex();
  const topDate = document.querySelector("#topDate");
  const topWeekday = document.querySelector("#topWeekday");
  const planDuration = document.querySelector("#planDuration");
  const yesterdayProgress = document.querySelector("#yesterdayProgress");
  const homeTitle = document.querySelector("#homeTitle");
  const homeSubtitle = document.querySelector("#homeSubtitle");
  const progressLabel = document.querySelector("#progressLabel");
  const progressValue = document.querySelector("#progressValue");
  const heroProgressBar = document.querySelector("#heroProgressBar");
  const nextMealText = document.querySelector("#nextMealText");
  const planProgressNumber = document.querySelector("#planProgressNumber");

  topDate.textContent = new Intl.DateTimeFormat("zh-CN", {
    month: "long",
    day: "numeric"
  }).format(startOfToday());
  topWeekday.textContent = new Intl.DateTimeFormat("zh-CN", {
    weekday: "long"
  }).format(startOfToday());
  planDuration.textContent = `${getTrackedDurationDays()} 天`;
  yesterdayProgress.textContent = getYesterdayProgress();
  homeTitle.textContent = "今天";
  homeSubtitle.textContent = "长期执行中 · 菜单随反馈和训练调整";
  progressLabel.textContent = "本周位置";
  progressValue.textContent = `第 ${weekDayIndex + 1} 天 / 7`;
  heroProgressBar.style.width = `${((weekDayIndex + 1) / 7) * 100}%`;
  planProgressNumber.textContent = "长期";
  nextMealText.textContent = getNextMealText();
  updateCurrentPhase();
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
  const menu = getWeekMenu(getCurrentWeekDayIndex());
  document.querySelector("#homePrepText").textContent = menu.prep[0];
  renderTodoCheckboxes();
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
    { key: "dinner", label: "晚餐", time: "18:30", icon: "晚" },
    { key: "snack", label: "按需加餐", time: "训练或饥饿时", icon: "加" }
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

  document.querySelector("#menuPrep").innerHTML = `<ul class="clean-list">${menu.prep
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("")}</ul>`;

  document.querySelector("#menuSwaps").innerHTML = `<ul class="clean-list">${menu.swaps
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("")}</ul>`;

  renderDayTabs();
  updateMenuTrainingAdjustment();
}

function renderShopping() {
  const weekIndex = getCurrentWeekIndex();
  document.querySelector("#shoppingWeekDescription").textContent =
    `本周 · ${formatDateShort(toIsoDate(getWeekStartDate(weekIndex)))} 至 ${formatDateShort(toIsoDate(getWeekEndDate(weekIndex)))}，按实际替换增减小项。`;
  let index = 0;
  document.querySelector("#shoppingGroups").innerHTML = shoppingGroups
    .map(
      (group) => `
        <section class="shopping-group">
          <h2>${escapeHtml(group.title)}</h2>
          ${group.items
            .map((item) => {
              const id = `shop-${index++}`;
              return `
                <label class="shopping-check">
                  <input type="checkbox" value="${id}" ${shoppingChecked.has(id) ? "checked" : ""} />
                  <span class="check-ui" aria-hidden="true"></span>
                  <span>${escapeHtml(item)}</span>
                </label>
              `;
            })
            .join("")}
        </section>
      `
    )
    .join("");
  updateShoppingProgress();
}

function updateShoppingProgress() {
  const total = document.querySelectorAll(".shopping-check input").length;
  const count = shoppingChecked.size;
  document.querySelector("#shoppingCount").textContent = `${count} / ${total}`;
  document.querySelector("#shoppingProgressBar").style.width = total ? `${(count / total) * 100}%` : "0%";
}

function renderTodoCheckboxes() {
  document.querySelectorAll("[data-prep-check]").forEach((input) => {
    input.checked = todoChecked.has(input.dataset.prepCheck);
  });
}

function renderPhases() {
  document.querySelector("#phaseList").innerHTML = phases
    .map((phase, index) => {
      return `
        <article class="phase-card ${index === 0 ? "active" : ""}">
          <span class="phase-number">${phase.number}</span>
          <h3>${escapeHtml(phase.name)}</h3>
          <span>${escapeHtml(phase.period)}</span>
          <p>${escapeHtml(phase.description)}</p>
        </article>
      `;
    })
    .join("");
}

function updateCurrentPhase() {
  const currentPhaseEl = document.querySelector("#currentPhase");
  const currentPhaseDescription = document.querySelector("#currentPhaseDescription");
  currentPhaseEl.textContent = "长期执行";
  currentPhaseDescription.textContent = "按本周执行情况持续调整，不设结束日期。";
}

function renderLogs() {
  const logList = document.querySelector("#logList");
  if (logs.length === 0) {
    logList.innerHTML = `<div class="empty-card">还没有记录。完成今天的三餐后，在上方保存第一条打卡。</div>`;
    return;
  }

  logList.innerHTML = logs
    .slice()
    .sort((a, b) => b.createdAt - a.createdAt)
    .map((entry) => {
      const mealText = entry.meals.length ? entry.meals.join("、") : "未勾选餐次";
      const personName = entry.personId
        ? getMemberName(entry.personId)
        : entry.personName || entry.person || "成员";
      const details = [
        `饥饿 ${entry.hunger}/5`,
        `精力 ${entry.energy}/5`,
        `消化 ${entry.digestion}`,
        entry.training ? `训练 ${entry.training}` : "",
        entry.water ? `饮水 ${entry.water} ml` : "",
        entry.sleep ? `睡眠 ${entry.sleep} h` : ""
      ].filter(Boolean);
      return `
        <article class="log-entry">
          <div class="log-entry-head">
            <div>
              <strong>${escapeHtml(entry.date)} · ${escapeHtml(personName)}</strong>
              <span>${escapeHtml(mealText)}</span>
            </div>
            <button class="delete-log" type="button" data-delete-log="${entry.id}">删除</button>
          </div>
          <p>${escapeHtml(details.join(" · "))}</p>
          ${entry.notes ? `<p>${escapeHtml(entry.notes)}</p>` : ""}
        </article>
      `;
    })
    .join("");
}

function shareLogs() {
  if (logs.length === 0) {
    showToast("还没有可导出的记录");
    return;
  }

  const text = logs
    .slice()
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((entry) => {
      const personName = entry.personId
        ? getMemberName(entry.personId)
        : entry.personName || entry.person || "成员";
      const details = [
        `${entry.date} ${personName}`,
        `餐次：${entry.meals.join("、") || "无"}`,
        `饥饿 ${entry.hunger}/5`,
        `精力 ${entry.energy}/5`,
        `消化 ${entry.digestion}`,
        entry.training ? `训练 ${entry.training}` : "",
        entry.water ? `饮水 ${entry.water} ml` : "",
        entry.sleep ? `睡眠 ${entry.sleep} h` : "",
        entry.notes ? `备注 ${entry.notes}` : ""
      ].filter(Boolean);
      return details.join("；");
    })
    .join("\n");

  if (navigator.share) {
    navigator
      .share({ title: "长期饮食打卡记录", text })
      .catch(() => {});
    return;
  }

  copyText(text)
    .then(() => showToast("记录已复制"))
    .catch(() => showToast("当前浏览器无法复制"));
}

function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  textarea.remove();
  return copied ? Promise.resolve() : Promise.reject(new Error("copy failed"));
}

function switchScreen(screen) {
  currentScreen = screen;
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
      button.textContent = "清空勾选";
    }, 3000);
    return;
  }

  shoppingChecked = new Set();
  saveArray(STORAGE.shopping, []);
  renderShopping();
  resetShoppingArmed = false;
  window.clearTimeout(resetTimer);
  button.textContent = "清空勾选";
  showToast("采购勾选已清空");
}

function syncTrainingInputForLog() {
  const memberId = document.querySelector('input[name="person"]:checked')?.value || "a";
  const date = document.querySelector("#logDate").value || isoToday();
  const training = getTrainingFor(date, memberId);
  const labels = [training.strength ? "力量" : "", training.cardio ? "有氧" : ""].filter(Boolean);
  document.querySelector("#training").value = labels.join(" + ");
}

function handleLogSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const personId = data.get("person");
  const entry = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    date: data.get("date"),
    personId,
    personName: getMemberName(personId),
    meals: data.getAll("meals"),
    hunger: Number(data.get("hunger")),
    energy: Number(data.get("energy")),
    digestion: data.get("digestion"),
    training: String(data.get("training") || "").trim(),
    water: String(data.get("water") || "").trim(),
    sleep: String(data.get("sleep") || "").trim(),
    notes: String(data.get("notes") || "").trim(),
    createdAt: Date.now()
  };

  logs.push(entry);
  saveArray(STORAGE.logs, logs);
  renderLogs();
  updateTopStatus();
  form.reset();
  document.querySelector("#logDate").value = isoToday();
  document.querySelector("#hungerRange").value = "3";
  document.querySelector("#energyRange").value = "3";
  document.querySelector("#hungerValue").textContent = "3";
  document.querySelector("#energyValue").textContent = "3";
  syncTrainingInputForLog();
  showToast("今日记录已保存");
}

function handleDeleteLog(id) {
  logs = logs.filter((entry) => entry.id !== id);
  saveArray(STORAGE.logs, logs);
  renderLogs();
  updateTopStatus();
  showToast("记录已删除");
}

document.addEventListener("click", (event) => {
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

  const trainingMemberButton = event.target.closest("[data-training-member]");
  if (trainingMemberButton) {
    trainingMemberId = trainingMemberButton.dataset.trainingMember;
    renderTraining();
    renderMenu();
    return;
  }

  const trainingTypeButton = event.target.closest("[data-training-type]");
  if (trainingTypeButton) {
    setTrainingType(trainingTypeButton.dataset.trainingType);
    return;
  }

  const feedbackButton = event.target.closest("[data-feedback]");
  if (feedbackButton) {
    const menuItemId = feedbackButton.dataset.menuItem;
    const value = feedbackButton.dataset.feedback;
    if (dishFeedback[menuItemId] === value) {
      delete dishFeedback[menuItemId];
    } else {
      dishFeedback[menuItemId] = value;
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

  const deleteButton = event.target.closest("[data-delete-log]");
  if (deleteButton) {
    handleDeleteLog(deleteButton.dataset.deleteLog);
  }
});

document.addEventListener("change", (event) => {
  if (event.target.matches(".shopping-check input")) {
    if (event.target.checked) {
      shoppingChecked.add(event.target.value);
    } else {
      shoppingChecked.delete(event.target.value);
    }
    saveArray(STORAGE.shopping, [...shoppingChecked]);
    updateShoppingProgress();
  }

  if (event.target.matches("[data-prep-check]")) {
    if (event.target.checked) {
      todoChecked.add(event.target.dataset.prepCheck);
    } else {
      todoChecked.delete(event.target.dataset.prepCheck);
    }
    saveArray(getTodoStorageKey(), [...todoChecked]);
  }

  if (event.target.matches('input[name="person"]') || event.target.id === "logDate") {
    syncTrainingInputForLog();
  }
});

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
document.querySelector("#saveMemberNames").addEventListener("click", saveMemberNames);
document.querySelector("#openMemberDialog").addEventListener("click", openMemberDialog);
document.querySelector("#cancelMemberDialog").addEventListener("click", () => {
  document.querySelector("#memberDialog").close();
});
document.querySelector("#saveMemberDialog").addEventListener("click", saveMemberNamesFromDialog);
document.querySelector("#memberDialog").addEventListener("click", (event) => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});
document.querySelector("#memberANameInput").addEventListener("change", saveMemberNames);
document.querySelector("#memberBNameInput").addEventListener("change", saveMemberNames);
document.querySelector("#logForm").addEventListener("submit", handleLogSubmit);
document.querySelector("#shareLogs").addEventListener("click", shareLogs);

document.querySelector("#hungerRange").addEventListener("input", (event) => {
  document.querySelector("#hungerValue").textContent = event.target.value;
});

document.querySelector("#energyRange").addEventListener("input", (event) => {
  document.querySelector("#energyValue").textContent = event.target.value;
});

const initialScreen = location.hash.replace("#", "");
if (["home", "menu", "shopping", "log", "plan"].includes(initialScreen)) {
  currentScreen = initialScreen;
}

selectedMenuIndex = getCurrentWeekDayIndex();
document.querySelector("#logDate").value = isoToday();
renderToday();
renderMenu();
renderShopping();
renderTodoCheckboxes();
renderPhases();
renderLogs();
updateTopStatus();
renderTraining();
renderOutsideMeals();
syncTrainingInputForLog();
switchScreen(currentScreen);
setupInstallExperience();
registerServiceWorker();
