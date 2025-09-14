const TelegramBot = require('node-telegram-bot-api');
const token = '7834084330:AAFfZs2pRee4pFInPUz-OG1qf6dbp6jN4bM';
const bot = new TelegramBot(token, { polling: true });

const userStates = {};

// رسالة ترحيب عند كتابة /start
bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(chatId, '👋 أهلاً بيك! اكتب "لينك" للحصول على الرابط، أو ابدأ بكتابة اسمك.');
  delete userStates[chatId]; // إعادة تعيين الحالة
});

// التعامل مع الرسائل العادية
bot.on('message', (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text?.trim().toLowerCase();

  // تجاهل /start لأنها اتعالجت فوق
  if (text === '/start') return;

  if (!userStates[chatId]) {
    bot.sendMessage(chatId, '👤 ممكن تكتب اسمك؟');
    userStates[chatId] = { step: 'name' };
    return;
  }

  const state = userStates[chatId];

  if (state.step === 'name') {
    state.name = msg.text;
    state.step = 'email';
    bot.sendMessage(chatId, `👍 تمام يا ${state.name}! دلوقتي اكتب الإيميل بتاعك.`);
    return;
  }

  if (state.step === 'email') {
    state.email = msg.text;
    bot.sendMessage(chatId, `✅ شكراً يا ${state.name}! تم تسجيل الإيميل: ${state.email}`);
    delete userStates[chatId];
    return;
  }

  bot.sendMessage(chatId, '❓ مش فاهمك، ممكن تبدأ من جديد بكتابة /start.');
  delete userStates[chatId];
});
