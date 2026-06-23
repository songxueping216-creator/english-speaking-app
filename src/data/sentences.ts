export interface Sentence {
  id: string
  text: string
  translation: string
  category: string
  difficulty: number
  words: string[] // key words to check pronunciation
}

export interface SentenceCategory {
  id: string
  title: string
  icon: string
  description: string
}

export const sentenceCategories: SentenceCategory[] = [
  { id: 'greetings', title: '问候与介绍', icon: '👋', description: '基本问候和自我介绍' },
  { id: 'food', title: '饮食点餐', icon: '🍽️', description: '餐厅、咖啡店相关' },
  { id: 'travel', title: '出行交通', icon: '🚗', description: '问路、坐车、旅行' },
  { id: 'shopping_cat', title: '购物消费', icon: '🛒', description: '购物、问价格、退货' },
  { id: 'daily', title: '日常生活', icon: '🏠', description: '天气、时间、日常对话' },
  { id: 'work', title: '工作场景', icon: '💼', description: '会议、邮件、电话' },
]

export const sentences: Sentence[] = [
  // 问候与介绍
  { id: 'g1', text: 'Hello, how are you?', translation: '你好，你怎么样？', category: 'greetings', difficulty: 1, words: ['hello', 'how', 'are', 'you'] },
  { id: 'g2', text: 'Nice to meet you.', translation: '很高兴认识你。', category: 'greetings', difficulty: 1, words: ['nice', 'to', 'meet', 'you'] },
  { id: 'g3', text: 'My name is John. What is your name?', translation: '我叫John，你叫什么名字？', category: 'greetings', difficulty: 1, words: ['my', 'name', 'is', 'what', 'your'] },
  { id: 'g4', text: 'Where are you from?', translation: '你从哪里来？', category: 'greetings', difficulty: 1, words: ['where', 'are', 'you', 'from'] },
  { id: 'g5', text: 'I am from China.', translation: '我来自中国。', category: 'greetings', difficulty: 1, words: ['i', 'am', 'from', 'china'] },
  { id: 'g6', text: 'Good morning! Have a nice day!', translation: '早上好！祝你有美好的一天！', category: 'greetings', difficulty: 1, words: ['good', 'morning', 'have', 'nice', 'day'] },

  // 饮食点餐
  { id: 'f1', text: 'Can I have a cup of coffee, please?', translation: '请给我一杯咖啡。', category: 'food', difficulty: 1, words: ['can', 'have', 'cup', 'coffee', 'please'] },
  { id: 'f2', text: 'I would like to order a hamburger.', translation: '我想点一个汉堡包。', category: 'food', difficulty: 1, words: ['would', 'like', 'order', 'hamburger'] },
  { id: 'f3', text: 'How much is this?', translation: '这个多少钱？', category: 'food', difficulty: 1, words: ['how', 'much', 'is', 'this'] },
  { id: 'f4', text: 'The food is delicious. Thank you!', translation: '食物很好吃，谢谢！', category: 'food', difficulty: 1, words: ['the', 'food', 'is', 'delicious', 'thank'] },
  { id: 'f5', text: 'Can I have the bill, please?', translation: '请给我账单。', category: 'food', difficulty: 1, words: ['can', 'have', 'the', 'bill', 'please'] },
  { id: 'f6', text: 'I want a medium pizza with extra cheese.', translation: '我想要一个中号披萨，加额外芝士。', category: 'food', difficulty: 2, words: ['want', 'medium', 'pizza', 'with', 'extra', 'cheese'] },

  // 出行交通
  { id: 't1', text: 'Excuse me, where is the bus stop?', translation: '打扰一下，公交站在哪里？', category: 'travel', difficulty: 1, words: ['excuse', 'where', 'bus', 'stop'] },
  { id: 't2', text: 'Go straight and turn left at the corner.', translation: '直走然后在拐角处左转。', category: 'travel', difficulty: 2, words: ['go', 'straight', 'turn', 'left', 'corner'] },
  { id: 't3', text: 'How do I get to the train station?', translation: '我怎么去火车站？', category: 'travel', difficulty: 1, words: ['how', 'get', 'to', 'train', 'station'] },
  { id: 't4', text: 'How long does it take to get there?', translation: '去那里要多久？', category: 'travel', difficulty: 2, words: ['how', 'long', 'does', 'take', 'get', 'there'] },
  { id: 't5', text: 'I need a taxi to the airport.', translation: '我需要一辆出租车去机场。', category: 'travel', difficulty: 1, words: ['need', 'taxi', 'to', 'the', 'airport'] },
  { id: 't6', text: 'Is it far from here?', translation: '离这里远吗？', category: 'travel', difficulty: 1, words: ['is', 'it', 'far', 'from', 'here'] },

  // 购物消费
  { id: 's1', text: 'How much does this cost?', translation: '这个多少钱？', category: 'shopping_cat', difficulty: 1, words: ['how', 'much', 'does', 'this', 'cost'] },
  { id: 's2', text: 'Can I try this on?', translation: '我可以试穿吗？', category: 'shopping_cat', difficulty: 1, words: ['can', 'try', 'this', 'on'] },
  { id: 's3', text: 'Do you have this in a smaller size?', translation: '这个有小一号的吗？', category: 'shopping_cat', difficulty: 2, words: ['do', 'have', 'this', 'smaller', 'size'] },
  { id: 's4', text: 'I am just looking, thank you.', translation: '我只是看看，谢谢。', category: 'shopping_cat', difficulty: 1, words: ['just', 'looking', 'thank', 'you'] },
  { id: 's5', text: 'Can I pay by credit card?', translation: '我可以用信用卡付款吗？', category: 'shopping_cat', difficulty: 1, words: ['can', 'pay', 'by', 'credit', 'card'] },

  // 日常生活
  { id: 'd1', text: 'What time is it now?', translation: '现在几点了？', category: 'daily', difficulty: 1, words: ['what', 'time', 'is', 'it', 'now'] },
  { id: 'd2', text: 'It is a sunny day today.', translation: '今天是个晴天。', category: 'daily', difficulty: 1, words: ['it', 'is', 'sunny', 'day', 'today'] },
  { id: 'd3', text: 'I go to bed at ten o\'clock every night.', translation: '我每晚十点上床睡觉。', category: 'daily', difficulty: 2, words: ['go', 'to', 'bed', 'at', 'ten', 'clock', 'every', 'night'] },
  { id: 'd4', text: 'Can you help me, please?', translation: '你能帮我一下吗？', category: 'daily', difficulty: 1, words: ['can', 'you', 'help', 'me', 'please'] },
  { id: 'd5', text: 'I don\'t understand. Can you say it again?', translation: '我不明白，你能再说一遍吗？', category: 'daily', difficulty: 1, words: ['don\'t', 'understand', 'can', 'say', 'again'] },
  { id: 'd6', text: 'What do you do in your free time?', translation: '你空闲时间做什么？', category: 'daily', difficulty: 2, words: ['what', 'do', 'you', 'free', 'time'] },

  // 工作场景
  { id: 'w1', text: 'I have a meeting at 3 PM.', translation: '我下午三点有一个会议。', category: 'work', difficulty: 2, words: ['have', 'meeting', 'at', 'three', 'pm'] },
  { id: 'w2', text: 'Could you please send me the file?', translation: '你能把文件发给我吗？', category: 'work', difficulty: 2, words: ['could', 'you', 'please', 'send', 'file'] },
  { id: 'w3', text: 'Let me check my schedule.', translation: '让我看看我的日程安排。', category: 'work', difficulty: 2, words: ['let', 'me', 'check', 'schedule'] },
  { id: 'w4', text: 'Nice working with you!', translation: '和你一起工作很愉快！', category: 'work', difficulty: 1, words: ['nice', 'working', 'with', 'you'] },
  { id: 'w5', text: 'I will call you back later.', translation: '我稍后给你回电话。', category: 'work', difficulty: 1, words: ['will', 'call', 'you', 'back', 'later'] },
]