const { Client, GatewayIntentBits } = require('discord.js');
const { joinVoiceChannel } = require('@discordjs/voice');
const express = require('react'); // ใช้ express สร้างเซิร์ฟเวอร์จำลอง

const app = express();
app.get('/', (req, res) => res.send('บอทออนไลน์ 24 ชั่วโมงเรียบร้อยแล้ว!'));
app.listen(3000);

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildVoiceStates
    ]
});

client.on('ready', () => {
    console.log(`${client.user.tag} พร้อมทำงานแล้ว!`);
    
    // --------------------------------------------------------
    // ลบภาษาไทยออกแล้วใส่ตัวเลข ID ของคุณลงไปในเครื่องหมายคำพูด ''
    // --------------------------------------------------------
    const channelId = '1529890741390807191'; 
    const guildId = '1509521288341885059';

    const channel = client.channels.cache.get(channelId);
    if (!channel) return console.error("หาห้องเสียงไม่เจอ กรุณาเช็ก ID อีกครั้ง");

    try {
        joinVoiceChannel({
            channelId: channelId,
            guildId: guildId,
            adapterCreator: channel.guild.voiceAdapterCreator,
        });
        console.log('บอทเข้าห้องเสียงสำเร็จแล้ว!');
    } catch (error) {
        console.error('เกิดข้อผิดพลาดในการเข้าห้องเสียง:', error);
    }
});

// ระบบจะดึงรหัส Token จากหน้าเว็บ Render มาใส่ให้เองอัตโนมัติ ห้ามแก้ไขบรรทัดนี้
client.login(process.env.TOKEN);
