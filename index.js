const { Client, GatewayIntentBits, REST, Routes, SlashCommandBuilder } = require('discord.js');
const { joinVoiceChannel, getVoiceConnection } = require('@discordjs/voice');
const express = require('express');

const app = express();
app.get('/', (req, res) => res.send('บอทเดินทางพร้อมใช้งาน!'));
app.listen(3000);

const client = new Client({
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildVoiceStates]
});

// สร้างคำสั่งแบบ Global (ใช้ได้ทุกเซิร์ฟเวอร์ที่บอทอยู่)
const commands = [
    new SlashCommandBuilder().setName('ping').setDescription('เช็กความเร็วบอท'),
    new SlashCommandBuilder().setName('join').setDescription('ให้บอทเข้ามาห้องที่คุณอยู่ตอนนี้'),
    new SlashCommandBuilder().setName('leave').setDescription('ให้บอทออกจากห้อง')
];

client.on('ready', async () => {
    console.log(`${client.user.tag} พร้อมเดินทางแล้ว!`);
    
    // ลงทะเบียนคำสั่งแบบ Global (ใช้ได้ทุกที่ที่เพิ่มบอทเข้าไป)
    const rest = new REST({ version: '10' }).setToken(process.env.TOKEN);
    try {
        await rest.put(Routes.applicationCommands(client.user.id), { body: commands });
        console.log('ลงทะเบียนคำสั่งสำเร็จ!');
    } catch (e) { console.error(e); }
});

client.on('interactionCreate', async interaction => {
    if (!interaction.isChatInputCommand()) return;

    // คำสั่ง /join (ให้บอทมาที่ห้องของผู้ใช้ทันที)
    if (interaction.commandName === 'join') {
        const member = interaction.member;
        if (!member.voice.channel) return interaction.reply('❌ คุณต้องอยู่ในห้องเสียงก่อน!');
        
        joinVoiceChannel({
            channelId: member.voice.channel.id,
            guildId: interaction.guild.id,
            adapterCreator: interaction.guild.voiceAdapterCreator,
        });
        await interaction.reply(`🎤 บอทมาหาคุณที่ห้อง **${member.voice.channel.name}** แล้วครับ!`);
    }

    // คำสั่ง /leave
    if (interaction.commandName === 'leave') {
        const connection = getVoiceConnection(interaction.guild.id);
        if (connection) {
            connection.destroy();
            await interaction.reply('👋 บอทออกจากห้องนี้แล้วครับ');
        } else {
            await interaction.reply('❌ บอทไม่ได้อยู่ในห้องนี้ครับ');
        }
    }

    if (interaction.commandName === 'ping') {
        await interaction.reply(`🏓 Pong! (${client.ws.ping}ms)`);
    }
});

client.login(process.env.TOKEN);
        
