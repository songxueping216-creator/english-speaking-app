export interface ShadowingMaterial {
  id: string
  title: string
  description: string
  text: string
  duration: number // seconds
  level: number
  source: string
}

export const shadowingMaterials: ShadowingMaterial[] = [
  {
    id: 'sh1',
    title: '自我介绍',
    description: '简单的自我介绍对话，语速缓慢',
    text: `A: Hi, my name is Tom. What's your name?
B: I'm Lisa. Nice to meet you, Tom.
A: Nice to meet you too. Where are you from?
B: I'm from Canada. How about you?
A: I'm from the United States.`,
    duration: 25,
    level: 1,
    source: '日常对话',
  },
  {
    id: 'sh2',
    title: '在咖啡店',
    description: '咖啡店点单对话',
    text: `A: Good morning! What can I get for you?
B: Hi, can I have a small latte please?
A: Sure. Hot or iced?
B: Hot, please. With no sugar.
A: That's $4.50. Cash or card?
B: Card, please.
A: Here you go. Have a nice day!
B: Thank you, you too!`,
    duration: 30,
    level: 1,
    source: '日常对话',
  },
  {
    id: 'sh3',
    title: '问路',
    description: '街道上问路指路',
    text: `A: Excuse me, is there a bank near here?
B: Yes, there's one on Main Street.
A: How do I get there?
B: Go straight for two blocks, then turn right. The bank is next to the post office.
A: Thank you so much!
B: You're welcome. Have a good day!`,
    duration: 28,
    level: 1,
    source: '日常对话',
  },
  {
    id: 'sh4',
    title: '打电话预约',
    description: '电话预约牙医',
    text: `A: Hello, City Dental. How can I help you?
B: Hi, I'd like to make an appointment.
A: Sure. What day works for you?
B: Is this Friday okay?
A: Yes, we have a 2 PM slot. Is that good?
B: Perfect. Thank you!
A: You're welcome. See you Friday at 2.`,
    duration: 32,
    level: 2,
    source: '日常对话',
  },
  {
    id: 'sh5',
    title: '购物退换',
    description: '商场退货对话',
    text: `A: Hi, I'd like to return this shirt.
B: Do you have the receipt?
A: Yes, here it is.
B: Was there anything wrong with it?
A: It's too small. Do you have a larger size?
B: Let me check... Yes, here's a medium.
A: That's great, thank you!`,
    duration: 30,
    level: 2,
    source: '日常对话',
  },
  {
    id: 'sh6',
    title: '自我介绍 (长版)',
    description: '更详细的自我介绍，练流利度',
    text: `Hello everyone. My name is David. I'm 25 years old and I'm from Beijing, China. I work as a software developer. In my free time, I like reading books and playing basketball. I'm learning English because I want to travel around the world and make new friends from different countries. I'm excited to be here and I hope we can all improve our English together.`,
    duration: 35,
    level: 2,
    source: '演讲练习',
  },
  {
    id: 'sh7',
    title: '餐厅入座点餐',
    description: '餐厅从入座到点餐完整对话',
    text: `A: Good evening. Welcome to Bella's Italian. Do you have a reservation?
B: No, we don't. Is there a table for two available?
A: Of course. Right this way, please.
B: Thank you.
A: Here's the menu. Can I start you off with some drinks?
B: Yes, I'll have a glass of water, please.
A: Certainly. I'll be back to take your order in a few minutes.`,
    duration: 40,
    level: 2,
    source: '日常对话',
  },
  {
    id: 'sh8',
    title: '天气闲聊',
    description: '英式天气闲聊入门',
    text: `A: Lovely weather we're having today, isn't it?
B: Yes, it's beautiful! Much better than yesterday.
A: I know. It was raining all day yesterday.
B: I heard it's going to be sunny all week.
A: That's great news. I'm planning to go to the park this weekend.
B: Sounds wonderful. I might do the same.`,
    duration: 35,
    level: 1,
    source: '日常对话',
  },
]