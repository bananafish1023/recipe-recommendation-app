const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 4000;

// 中间件
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 菜谱数据库（50个菜谱）
const recipes = [
  {
    "id": 1,
    "name": "麻婆豆腐",
    "description": "四川传统名菜，麻辣鲜香，豆腐嫩滑",
    "calories": "180大卡/100g",
    "ingredients": ["豆腐", "猪肉末", "豆瓣酱", "花椒", "辣椒粉", "葱姜蒜", "料酒", "酱油", "淀粉"],
    "cuisine": "川菜",
    "tags": ["带汤", "辣", "下饭菜", "家常"],
    "matchScore": 0
  },
  {
    "id": 2,
    "name": "水煮鱼",
    "description": "川菜经典，鱼肉鲜嫩，麻辣浓郁",
    "calories": "220大卡/100g",
    "ingredients": ["草鱼", "豆芽", "干辣椒", "花椒", "姜蒜", "豆瓣酱", "料酒", "淀粉", "香菜"],
    "cuisine": "川菜",
    "tags": ["带汤", "辣", "鱼", "宴客菜"],
    "matchScore": 0
  },
  {
    "id": 3,
    "name": "宫保鸡丁",
    "description": "经典川菜，鸡肉嫩滑，花生香脆，酸甜微辣",
    "calories": "190大卡/100g",
    "ingredients": ["鸡胸肉", "花生", "干辣椒", "花椒", "葱姜蒜", "酱油", "醋", "糖", "料酒", "淀粉"],
    "cuisine": "川菜",
    "tags": ["炒菜", "微辣", "下饭菜", "宴客菜"],
    "matchScore": 0
  },
  {
    "id": 4,
    "name": "回锅肉",
    "description": "四川家常菜，五花肉肥而不腻，香辣可口",
    "calories": "250大卡/100g",
    "ingredients": ["五花肉", "青椒", "蒜苗", "豆瓣酱", "豆豉", "姜蒜", "料酒", "酱油", "糖"],
    "cuisine": "川菜",
    "tags": ["炒菜", "辣", "下饭菜", "肉菜"],
    "matchScore": 0
  },
  {
    "id": 5,
    "name": "夫妻肺片",
    "description": "川菜凉菜代表，麻辣鲜香，牛杂爽脆",
    "calories": "160大卡/100g",
    "ingredients": ["牛肉", "牛肚", "牛舌", "花生", "花椒油", "辣椒油", "酱油", "醋", "糖", "香菜"],
    "cuisine": "川菜",
    "tags": ["凉菜", "辣", "开胃菜", "下酒菜"],
    "matchScore": 0
  },
  {
    "id": 6,
    "name": "鱼香肉丝",
    "description": "经典川菜，肉丝嫩滑，鱼香味浓郁",
    "calories": "180大卡/100g",
    "ingredients": ["猪里脊", "木耳", "胡萝卜", "青椒", "姜蒜", "泡椒", "酱油", "醋", "糖", "淀粉"],
    "cuisine": "川菜",
    "tags": ["炒菜", "微辣", "下饭菜", "家常"],
    "matchScore": 0
  },
  {
    "id": 7,
    "name": "毛血旺",
    "description": "重庆江湖菜，麻辣鲜香，内容丰富",
    "calories": "210大卡/100g",
    "ingredients": ["鸭血", "毛肚", "午餐肉", "豆芽", "宽粉", "干辣椒", "花椒", "豆瓣酱", "火锅底料"],
    "cuisine": "川菜",
    "tags": ["带汤", "辣", "火锅", "宴客菜"],
    "matchScore": 0
  },
  {
    "id": 8,
    "name": "辣子鸡",
    "description": "重庆特色菜，鸡肉干香，麻辣过瘾",
    "calories": "230大卡/100g",
    "ingredients": ["鸡腿肉", "干辣椒", "花椒", "花生", "葱姜蒜", "料酒", "酱油", "淀粉", "芝麻"],
    "cuisine": "川菜",
    "tags": ["炒菜", "辣", "下酒菜", "宴客菜"],
    "matchScore": 0
  },
  {
    "id": 9,
    "name": "酸菜鱼",
    "description": "川渝名菜，酸爽开胃，鱼肉鲜嫩",
    "calories": "190大卡/100g",
    "ingredients": ["草鱼", "酸菜", "泡椒", "姜蒜", "干辣椒", "花椒", "料酒", "淀粉", "香菜"],
    "cuisine": "川菜",
    "tags": ["带汤", "酸辣", "鱼", "开胃菜"],
    "matchScore": 0
  },
  {
    "id": 10,
    "name": "口水鸡",
    "description": "四川凉菜，鸡肉嫩滑，麻辣鲜香",
    "calories": "170大卡/100g",
    "ingredients": ["鸡腿肉", "花生", "芝麻", "花椒油", "辣椒油", "酱油", "醋", "糖", "姜蒜", "香菜"],
    "cuisine": "川菜",
    "tags": ["凉菜", "辣", "开胃菜", "下酒菜"],
    "matchScore": 0
  },
  {
    "id": 11,
    "name": "白切鸡",
    "description": "粤菜经典，鸡肉鲜嫩，原汁原味",
    "calories": "160大卡/100g",
    "ingredients": ["三黄鸡", "姜", "葱", "料酒", "盐", "香油", "沙姜", "酱油"],
    "cuisine": "粤菜",
    "tags": ["凉菜", "清淡", "宴客菜", "经典"],
    "matchScore": 0
  },
  {
    "id": 12,
    "name": "叉烧",
    "description": "广东烧味，肉质软嫩，甜咸适口",
    "calories": "280大卡/100g",
    "ingredients": ["猪梅花肉", "叉烧酱", "蜂蜜", "料酒", "酱油", "蚝油", "蒜", "五香粉"],
    "cuisine": "粤菜",
    "tags": ["烤制", "甜咸", "下饭菜", "肉菜"],
    "matchScore": 0
  },
  {
    "id": 13,
    "name": "清蒸鲈鱼",
    "description": "粤菜代表，鱼肉鲜嫩，清淡健康",
    "calories": "120大卡/100g",
    "ingredients": ["鲈鱼", "姜", "葱", "料酒", "酱油", "香油", "香菜"],
    "cuisine": "粤菜",
    "tags": ["蒸菜", "清淡", "鱼", "健康"],
    "matchScore": 0
  },
  {
    "id": 14,
    "name": "煲仔饭",
    "description": "广东特色，米饭香脆，配料丰富",
    "calories": "320大卡/100g",
    "ingredients": ["大米", "腊肠", "腊肉", "青菜", "酱油", "香油", "姜", "鸡蛋"],
    "cuisine": "粤菜",
    "tags": ["主食", "咸香", "家常", "煲仔"],
    "matchScore": 0
  },
  {
    "id": 15,
    "name": "老火靓汤",
    "description": "广东养生汤，汤汁浓郁，营养丰富",
    "calories": "90大卡/100g",
    "ingredients": ["猪骨", "玉米", "胡萝卜", "山药", "枸杞", "红枣", "姜", "盐"],
    "cuisine": "粤菜",
    "tags": ["带汤", "清淡", "养生", "健康"],
    "matchScore": 0
  },
  {
    "id": 16,
    "name": "剁椒鱼头",
    "description": "湘菜名菜，鱼头鲜嫩，剁椒香辣",
    "calories": "200大卡/100g",
    "ingredients": ["鳙鱼头", "剁椒", "姜蒜", "料酒", "酱油", "葱花", "香油"],
    "cuisine": "湘菜",
    "tags": ["蒸菜", "辣", "鱼", "宴客菜"],
    "matchScore": 0
  },
  {
    "id": 17,
    "name": "农家小炒肉",
    "description": "湖南家常菜，猪肉香辣，下饭神器",
    "calories": "210大卡/100g",
    "ingredients": ["五花肉", "青椒", "红椒", "豆豉", "蒜", "酱油", "料酒", "糖"],
    "cuisine": "湘菜",
    "tags": ["炒菜", "辣", "下饭菜", "家常"],
    "matchScore": 0
  },
  {
    "id": 18,
    "name": "毛氏红烧肉",
    "description": "湖南特色，五花肉软糯，甜咸适口",
    "calories": "320大卡/100g",
    "ingredients": ["五花肉", "冰糖", "料酒", "酱油", "姜", "八角", "桂皮", "香叶"],
    "cuisine": "湘菜",
    "tags": ["炖菜", "甜咸", "肉菜", "经典"],
    "matchScore": 0
  },
  {
    "id": 19,
    "name": "糖醋里脊",
    "description": "鲁菜经典，外酥里嫩，酸甜可口",
    "calories": "240大卡/100g",
    "ingredients": ["猪里脊", "淀粉", "面粉", "鸡蛋", "番茄酱", "糖", "醋", "料酒", "酱油"],
    "cuisine": "鲁菜",
    "tags": ["炸菜", "酸甜", "宴客菜", "经典"],
    "matchScore": 0
  },
  {
    "id": 20,
    "name": "葱烧海参",
    "description": "鲁菜名菜，海参软糯，葱香浓郁",
    "calories": "150大卡/100g",
    "ingredients": ["海参", "大葱", "姜", "料酒", "酱油", "糖", "淀粉", "高汤"],
    "cuisine": "鲁菜",
    "tags": ["烧菜", "咸鲜", "海鲜", "宴客菜"],
    "matchScore": 0
  },
  {
    "id": 21,
    "name": "九转大肠",
    "description": "山东名菜，大肠软糯，五味俱全",
    "calories": "280大卡/100g",
    "ingredients": ["猪大肠", "料酒", "酱油", "糖", "醋", "胡椒粉", "肉桂粉", "砂仁粉"],
    "cuisine": "鲁菜",
    "tags": ["烧菜", "咸甜", "特色", "宴客菜"],
    "matchScore": 0
  },
  {
    "id": 22,
    "name": "松鼠鳜鱼",
    "description": "苏州名菜，造型美观，外酥里嫩",
    "calories": "220大卡/100g",
    "ingredients": ["鳜鱼", "淀粉", "番茄酱", "糖", "醋", "松子", "青豆", "胡萝卜"],
    "cuisine": "苏菜",
    "tags": ["炸菜", "酸甜", "宴客菜", "造型菜"],
    "matchScore": 0
  },
  {
    "id": 23,
    "name": "清炖狮子头",
    "description": "淮扬名菜，肉丸嫩滑，汤汁清澈",
    "calories": "190大卡/100g",
    "ingredients": ["猪肉末", "荸荠", "白菜", "姜", "料酒", "盐", "淀粉", "高汤"],
    "cuisine": "苏菜",
    "tags": ["带汤", "清淡", "肉菜", "宴客菜"],
    "matchScore": 0
  },
  {
    "id": 24,
    "name": "东坡肉",
    "description": "杭州名菜，五花肉酥烂，甜咸适口",
    "calories": "350大卡/100g",
    "ingredients": ["五花肉", "料酒", "酱油", "冰糖", "姜", "葱", "八角"],
    "cuisine": "浙菜",
    "tags": ["炖菜", "甜咸", "肉菜", "经典"],
    "matchScore": 0
  },
  {
    "id": 25,
    "name": "龙井虾仁",
    "description": "杭州名菜，虾仁鲜嫩，茶香清雅",
    "calories": "130大卡/100g",
    "ingredients": ["虾仁", "龙井茶叶", "蛋清", "淀粉", "料酒", "盐", "植物油"],
    "cuisine": "浙菜",
    "tags": ["炒菜", "清淡", "海鲜", "宴客菜"],
    "matchScore": 0
  },
  {
    "id": 26,
    "name": "佛跳墙",
    "description": "福建名菜，食材丰富，汤汁浓郁",
    "calories": "180大卡/100g",
    "ingredients": ["海参", "鲍鱼", "鱼翅", "干贝", "花菇", "鸽蛋", "高汤", "料酒", "盐"],
    "cuisine": "闽菜",
    "tags": ["带汤", "豪华", "宴客菜", "养生"],
    "matchScore": 0
  },
  {
    "id": 27,
    "name": "荔枝肉",
    "description": "福建特色，外酥里嫩，酸甜可口",
    "calories": "210大卡/100g",
    "ingredients": ["猪里脊", "荸荠", "番茄酱", "糖", "醋", "料酒", "淀粉", "蒜"],
    "cuisine": "闽菜",
    "tags": ["炸菜", "酸甜", "下饭菜", "特色"],
    "matchScore": 0
  },
  {
    "id": 28,
    "name": "臭鳜鱼",
    "description": "安徽名菜，闻臭吃香，鱼肉鲜嫩",
    "calories": "190大卡/100g",
    "ingredients": ["鳜鱼", "臭豆腐", "姜", "蒜", "辣椒", "料酒", "酱油", "糖"],
    "cuisine": "徽菜",
    "tags": ["烧菜", "特色", "鱼", "下饭菜"],
    "matchScore": 0
  },
  {
    "id": 29,
    "name": "毛豆腐",
    "description": "安徽特色，豆腐发酵，口感独特",
    "calories": "140大卡/100g",
    "ingredients": ["毛豆腐", "辣椒酱", "葱", "酱油", "香油"],
    "cuisine": "徽菜",
    "tags": ["煎菜", "特色", "下饭菜", "小吃"],
    "matchScore": 0
  },
  {
    "id": 30,
    "name": "意大利面",
    "description": "经典意面，面条Q弹，酱汁浓郁",
    "calories": "220大卡/100g",
    "ingredients": ["意大利面", "番茄", "洋葱", "大蒜", "牛肉末", "番茄酱", "橄榄油", "罗勒", "帕玛森奶酪"],
    "cuisine": "西餐",
    "tags": ["主食", "咸香", "家常", "西式"],
    "matchScore": 0
  },
  {
    "id": 31,
    "name": "牛排",
    "description": "西餐经典，肉质鲜嫩，香味浓郁",
    "calories": "280大卡/100g",
    "ingredients": ["牛排", "黑胡椒", "盐", "黄油", "大蒜", "迷迭香", "橄榄油"],
    "cuisine": "西餐",
    "tags": ["煎菜", "肉菜", "宴客菜", "西式"],
    "matchScore": 0
  },
  {
    "id": 32,
    "name": "罗宋汤",
    description: "俄罗斯风味，酸甜开胃，营养丰富",
    calories: "110大卡/100g",
    ingredients: ["牛肉", "土豆", "胡萝卜", "洋葱", "卷心菜", "番茄", "番茄酱", "酸奶油"],
    cuisine: "西餐",
    tags: ["带汤", "酸甜", "开胃菜", "西式"],
    matchScore: 0
  },
  {
    "id": 33,
    "name": "披萨",
    description: "意大利美食，饼底香脆，配料丰富",
    calories: "260大卡/100g",
    ingredients: ["面粉", "酵母", "番茄酱", "马苏里拉奶酪", "意大利香肠", "青椒", "洋葱", "蘑菇", "橄榄油"],
    cuisine: "西餐",
    tags: ["烤制", "主食", "西式", "快餐"],
    matchScore: 0
  },
  {
    "id": 34,
    "name": "沙拉",
    description: "健康轻食，蔬菜新鲜，搭配丰富",
    calories: "80大卡/100g",
    ingredients: ["生菜", "番茄", "黄瓜", "胡萝卜", "橄榄", "奶酪", "沙拉酱", "橄榄油", "柠檬汁"],
    cuisine: "西餐",
    tags: ["凉菜", "清淡", "健康", "轻食"],
    matchScore: 0
  },
  {
    "id": 35,
    "name": "寿司",
    description: "日本美食，米饭香糯，配料新鲜",
    calories: "150大卡/100g",
    ingredients: ["寿司米", "寿司醋", "海苔", "三文鱼", "金枪鱼", "黄瓜", "鳄梨", "酱油", "芥末"],
    cuisine: "日料",
    tags: ["主食", "清淡", "海鲜", "日式"],
    matchScore: 0
  },
  {
    "id": 36,
    "name": "味噌汤",
    description: "日本传统汤品，味噌浓郁，营养健康",
    calories: "70大卡/100g",
    ingredients: ["味噌", "豆腐", "海带", "葱花", "柴鱼片", "水"],
    cuisine: "日料",
    tags: ["带汤", "清淡", "健康", "日式"],
    matchScore: 0
  },
  {
    "id": 37,
    "name": "天妇罗",
    description: "日式炸物，外酥里嫩，香脆可口",
    calories: "230大卡/100g",
    ingredients: ["虾", "茄子", "红薯", "面粉", "鸡蛋", "冰水", "天妇罗汁", "萝卜泥"],
    cuisine: "日料",
    tags: ["炸菜", "香脆", "海鲜", "日式"],
    matchScore: 0
  },
  {
    "id": 38,
    "name": "泡菜汤",
    description: "韩国特色，酸辣开胃，温暖身心",
    calories: "120大卡/100g",
    ingredients: ["泡菜", "猪肉", "豆腐", "洋葱", "大葱", "辣椒粉", "蒜", "酱油"],
    cuisine: "韩餐",
    tags: ["带汤", "辣", "酸辣", "开胃菜"],
    matchScore: 0
  },
  {
    "id": 39,
    "name": "石锅拌饭",
    description: "韩国经典，米饭香脆，配料丰富",
    calories: "280大卡/100g",
    ingredients: ["米饭", "牛肉", "鸡蛋", "胡萝卜", "菠菜", "豆芽", "香菇", "辣椒酱", "香油"],
    cuisine: "韩餐",
    tags: ["主食", "辣", "家常", "韩式"],
    matchScore: 0
  },
  {
    "id": 40,
    "name": "韩式炸鸡",
    description: "韩国流行美食，外酥里嫩，酱汁浓郁",
    calories: "290大卡/100g",
    ingredients: ["鸡翅", "面粉", "淀粉", "韩式辣酱", "蜂蜜", "酱油", "蒜", "芝麻"],
    cuisine: "韩餐",
    tags: ["炸菜", "辣", "甜辣", "快餐"],
    matchScore: 0
  },
  {
    "id": 41,
    "name": "番茄炒蛋",
    description: "家常经典，酸甜可口，营养丰富",
    calories: "110大卡/100g",
    ingredients: ["番茄", "鸡蛋", "糖", "盐", "葱花", "植物油"],
    cuisine: "家常菜",
    tags: ["炒菜", "清淡", "下饭菜", "快手菜"],
    matchScore: 0
  },
  {
    "id": 42,
    "name": "青椒肉丝",
    description: "家常下饭菜，肉丝嫩滑，青椒爽脆",
    calories: "150大卡/100g",
    ingredients: ["猪里脊", "青椒", "姜", "蒜", "料酒", "酱油", "淀粉", "糖"],
    cuisine: "家常菜",
    tags: ["炒菜", "清淡", "下饭菜", "快手菜"],
    matchScore: 0
  },
  {
    "id": 43,
    "name": "红烧排骨",
    description: "家常硬菜，排骨软烂，汤汁浓郁",
    calories: "240大卡/100g",
    ingredients: ["排骨", "冰糖", "料酒", "酱油", "姜", "葱", "八角", "桂皮"],
    cuisine: "家常菜",
    tags: ["炖菜", "甜咸", "肉菜", "家常"],
    matchScore: 0
  },
  {
    "id": 44,
    "name": "酸辣土豆丝",
    description: "家常小炒，酸辣爽口，下饭神器",
    calories: "90大卡/100g",
    ingredients: ["土豆", "干辣椒", "花椒", "醋", "糖", "盐", "蒜", "葱花"],
    cuisine: "家常菜",
    tags: ["炒菜", "酸辣", "下饭菜", "快手菜"],
    matchScore: 0
  },
  {
    "id": 45,
    "name": "紫菜蛋花汤",
    description: "简单快手汤，清淡鲜美",
    calories: "50大卡/100g",
    ingredients: ["紫菜", "鸡蛋", "葱花", "香油", "盐", "鸡精", "水"],
    cuisine: "家常菜",
    tags: ["带汤", "清淡", "快手菜", "健康"],
    matchScore: 0
  },
  {
    "id": 46,
    "name": "蒜蓉西兰花",
    description: "健康素菜，西兰花脆嫩，蒜香浓郁",
    calories: "70大卡/100g",
    ingredients: ["西兰花", "蒜", "盐", "植物油", "蚝油"],
    cuisine: "家常菜",
    tags: ["炒菜", "清淡", "素菜", "健康"],
    matchScore: 0
  },
  {
    "id": 47,
    "name": "可乐鸡翅",
    description: "家常美味，鸡翅嫩滑，甜咸适口",
    calories: "220大卡/100g",
    ingredients: ["鸡翅", "可乐", "料酒", "酱油", "姜", "葱", "芝麻"],
    cuisine: "家常菜",
    tags: ["烧菜", "甜咸", "肉菜", "家常"],
    matchScore: 0
  },
  {
    "id": 48,
    "name": "蛋炒饭",
    description: "经典主食，米饭粒粒分明，鸡蛋香浓",
    calories: "180大卡/100g",
    ingredients: ["米饭", "鸡蛋", "火腿", "青豆", "胡萝卜", "葱花", "盐", "酱油"],
    cuisine: "家常菜",
    tags: ["炒菜", "主食", "快手菜", "家常"],
    matchScore: 0
  },
  {
    "id": 49,
    "name": "凉拌黄瓜",
    description: "夏日凉菜，黄瓜爽脆，酸辣开胃",
    calories: "40大卡/100g",
    ingredients: ["黄瓜", "蒜", "醋", "糖", "盐", "辣椒油", "香油"],
    cuisine: "家常菜",
    tags: ["凉菜", "酸辣", "开胃菜", "快手菜"],
    matchScore: 0
  },
  {
    "id": 50,
    "name": "肉末蒸蛋",
    description: "家常蒸菜，蛋羹嫩滑，肉末鲜美",
    calories: "130大卡/100g",
    ingredients: ["鸡蛋", "猪肉末", "葱花", "酱油", "香油", "盐", "水"],
    cuisine: "家常菜",
    tags: ["蒸菜", "清淡", "下饭菜", "健康"],
    matchScore: 0
  }
];

// 关键词到标签的映射
const keywordMapping = {
  "带汤": ["带汤"],
  "汤": ["带汤"],
  "炖汤": ["带汤"],
  "煲汤": ["带汤"],
  "炒": ["炒菜"],
  "炒菜": ["炒菜"],
  "小炒": ["炒菜"],
  "凉菜": ["凉菜"],
  "凉拌": ["凉菜"],
  "冷菜": ["凉菜"],
  "蒸": ["蒸菜"],
  "蒸菜": ["蒸菜"],
  "清蒸": ["蒸菜"],
  "炸": ["炸菜"],
  "油炸": ["炸菜"],
  "煎": ["煎菜"],
  "煎炸": ["煎菜", "炸菜"],
  "烤": ["烤制"],
  "烧烤": ["烤制"],
  "烧": ["烧菜"],
  "红烧": ["烧菜"],
  "炖": ["炖菜"],
  "炖菜": ["炖菜"],
  "辣": ["辣"],
  "麻辣": ["辣"],
  "香辣": ["辣"],
  "微辣": ["辣"],
  "酸辣": ["酸辣"],
  "酸甜": ["酸甜"],
  "甜咸": ["甜咸"],
  "清淡": ["清淡"],
  "健康": ["健康"],
  "养生": ["养生"],
  "下饭菜": ["下饭菜"],
  "下饭": ["下饭菜"],
  "家常": ["家常"],
  "家常菜": ["家常"],
  "快手菜": ["快手菜"],
  "快手": ["快手菜"],
  "宴客菜": ["宴客菜"],
  "宴客": ["宴客菜"],
  "肉": ["肉菜"],
  "肉菜": ["肉菜"],
  "荤菜": ["肉菜"],
  "鱼": ["鱼"],
  "海鲜": ["海鲜"],
  "虾": ["海鲜"],
  "蟹": ["海鲜"],
  "素菜": ["素菜"],
  "蔬菜": ["素菜"],
  "主食": ["主食"],
  "米饭": ["主食"],
  "面食": ["主食"],
  "开胃菜": ["开胃菜"],
  "开胃": ["开胃菜"],
  "下酒菜": ["下酒菜"],
  "下酒": ["下酒菜"],
  "川菜": ["川菜"],
  "粤菜": ["粤菜"],
  "湘菜": ["湘菜"],
  "鲁菜": ["鲁菜"],
  "苏菜": ["苏菜"],
  "浙菜": ["浙菜"],
  "闽菜": ["闽菜"],
  "徽菜": ["徽菜"],
  "西餐": ["西餐"],
  "日料": ["日料"],
  "日本料理": ["日料"],
  "韩餐": ["韩餐"],
  "韩国料理": ["韩餐"]
};

// 计算匹配度
function calculateMatchScore(query, recipe) {
  let score = 0;
  const queryLower = query.toLowerCase();
  
  // 检查关键词映射
  Object.keys(keywordMapping).forEach(keyword => {
    if (queryLower.includes(keyword.toLowerCase())) {
      const tags = keywordMapping[keyword];
      tags.forEach(tag => {
        if (recipe.tags.includes(tag)) {
          score += 10;
        }
      });
    }
  });
  
  // 直接匹配标签
  recipe.tags.forEach(tag => {
    if (queryLower.includes(tag.toLowerCase())) {
      score += 5;
    }
  });
  
  // 匹配菜系
  if (queryLower.includes(recipe.cuisine.toLowerCase())) {
    score += 8;
  }
  
  // 匹配菜名
  if (recipe.name.toLowerCase().includes(queryLower) || queryLower.includes(recipe.name.toLowerCase())) {
    score += 15;
  }
  
  // 匹配描述
  if (recipe.description.toLowerCase().includes(queryLower)) {
    score += 3;
  }
  
  // 匹配食材
  recipe.ingredients.forEach(ingredient => {
    if (queryLower.includes(ingredient.toLowerCase())) {
      score += 2;
    }
  });
  
  return score;
}

// API路由
app.get('/api/recipes', (req, res) => {
  res.json(recipes);
});

app.post('/api/recommend', (req, res) => {
  const query = req.body.query;
  
  if (!query || query.trim() === '') {
    return res.status(400).json({ error: '请输入您的需求，例如：想吃带汤的' });
  }
  
  // 计算每个菜谱的匹配度
  const scoredRecipes = recipes.map(recipe => ({
    ...recipe,
    matchScore: calculateMatchScore(query, recipe)
  }));
  
  // 按匹配度排序，取前5名
  const recommendations = scoredRecipes
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 5);
  
  res.json({
    recommendations,
    query
  });
});

// 首页
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`今日菜谱服务器运行在 http://localhost:${PORT}`);
});