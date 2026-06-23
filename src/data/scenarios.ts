export interface Scenario {
  id: string
  title: string
  description: string
  icon: string
  level: number
  role: string
  openingLine: string
  hints: string[]
}

export interface DialogueTurn {
  speaker: 'user' | 'ai'
  text: string
  correction?: string
}

export const scenarios: Scenario[] = [
  {
    id: 'restaurant',
    title: '餐厅点餐',
    description: '在餐厅里点餐、询问菜品',
    icon: '🍽️',
    level: 1,
    role: '服务员',
    openingLine: 'Good evening! Welcome to our restaurant. How many people?',
    hints: ['a table for two', 'the menu', 'I would like to order', 'the bill'],
  },
  {
    id: 'directions',
    title: '问路指路',
    description: '问路、指路、找地方',
    icon: '🗺️',
    level: 1,
    role: '路人',
    openingLine: 'Excuse me, I think I am lost. Can you help me?',
    hints: ['go straight', 'turn left/right', 'next to', 'across from'],
  },
  {
    id: 'shopping',
    title: '购物',
    description: '买衣服、问价格、试穿',
    icon: '🛍️',
    level: 1,
    role: '店员',
    openingLine: 'Hi! Welcome to our store. Are you looking for anything specific?',
    hints: ['how much', 'try on', 'size medium', 'do you have...in blue'],
  },
  {
    id: 'hotel',
    title: '酒店入住',
    description: '预订房间、入住、退房',
    icon: '🏨',
    level: 1,
    role: '前台',
    openingLine: 'Good afternoon. Do you have a reservation?',
    hints: ['check in', 'single room', 'how many nights', 'wake-up call'],
  },
  {
    id: 'introduction',
    title: '自我介绍',
    description: '介绍自己和认识新朋友',
    icon: '👋',
    level: 1,
    role: '新朋友',
    openingLine: 'Hi! I don\'t think we\'ve met. I\'m Sarah. What\'s your name?',
    hints: ['my name is', 'I am from', 'I work as', 'nice to meet you'],
  },
  {
    id: 'phone',
    title: '打电话',
    description: '电话预约、咨询、留言',
    icon: '📞',
    level: 2,
    role: '接线员',
    openingLine: 'Hello, this is City Dental Clinic. How can I help you?',
    hints: ['make an appointment', 'what time', 'leave a message', 'call back'],
  },
  {
    id: 'coffee',
    title: '咖啡店',
    description: '点咖啡、闲聊',
    icon: '☕',
    level: 1,
    role: '咖啡师',
    openingLine: 'Hi there! What can I get for you today?',
    hints: ['a latte please', 'with/without sugar', 'to go', 'how much'],
  },
  {
    id: 'doctor',
    title: '看医生',
    description: '描述症状、看病',
    icon: '🏥',
    level: 2,
    role: '医生',
    openingLine: 'Hello, please have a seat. What seems to be the problem?',
    hints: ['I have a headache', 'for two days', 'it hurts when', 'medicine'],
  },
  {
    id: 'bus',
    title: '坐公交',
    description: '坐公交车、问路线',
    icon: '🚌',
    level: 1,
    role: '公交司机',
    openingLine: 'Where are you headed?',
    hints: ['how much is the fare', 'which stop', 'next stop', 'does this bus go to'],
  },
  {
    id: 'appointment',
    title: '约会安排',
    description: '约朋友见面、商量时间地点',
    icon: '📅',
    level: 1,
    role: '朋友',
    openingLine: 'Hey! I was thinking we could hang out this weekend. Are you free?',
    hints: ['what about Saturday', 'let us meet at', 'what time', 'see you then'],
  },
]