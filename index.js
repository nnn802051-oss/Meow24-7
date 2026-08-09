const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

// กำหนด ID ดิสคอร์ด และ ID ห้องที่อนุญาตให้บอททำงาน
const TARGET_GUILD_ID = '1509521288341885059';
const TARGET_CHANNEL_ID = '1529890741390807191';

client.on('ready', () => {
  console.log(`บอทล็อกอินสำเร็จในชื่อ: ${client.user.tag}`);
});

client.on('messageCreate', (message) => {
  // 1. ข้ามข้อความถ้ามาจากบอท
  if (message.author.bot) return;

  // 2. ตรวจสอบว่ามาจากดิสคอร์ดและห้องที่กำหนดหรือไม่
  if (message.guild?.id !== TARGET_GUILD_ID) return;
  if (message.channel.id !== TARGET_CHANNEL_ID) return;

  // --- พื้นที่สำหรับใส่คำสั่งบอท ---

  if (message.content === '!ping') {
    message.reply('Pong! บอทรับคำสั่งเฉพาะดิสนี้และห้องนี้เรียบร้อยครับ');
  }

  if (message.content === '!hi') {
    message.reply('สวัสดีครับ!');
  }
});

// ดึง Token จาก GitHub Secrets สั่งล็อกอินอัตโนมัติ
client.login(process.env.DISCORD_TOKEN);
  
