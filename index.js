const {
  Client,
  GatewayIntentBits,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle
} = require("discord.js");

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

// TOKEN COMES FROM RAILWAY LATER
const TOKEN = process.env.DISCORD_TOKEN;

// PUT YOUR CHANNEL ID HERE (numbers only)
const CHANNEL_ID = "1445181934694043752";

client.once("ready", async () => {
  console.log(`Logged in as ${client.user.tag}`);

  const channel = await client.channels.fetch(CHANNEL_ID);

  postJob(channel, {
    school: "Lincoln Middle School",
    dates: "Jan 10–12",
    time: "7:30 AM – 2:15 PM",
    teacher: "Ms. Ramirez"
  });
});

async function postJob(channel, job) {
  const embed = new EmbedBuilder()
    .setTitle("📢 New Sub Job Available")
    .addFields(
      { name: "🏫 School", value: job.school, inline: true },
      { name: "📅 Dates", value: job.dates, inline: true },
      { name: "⏰ Time", value: job.time, inline: true },
      { name: "👩‍🏫 Teacher", value: job.teacher }
    )
    .setColor(0x2f3136);

  const row = new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setCustomId("accept")
      .setLabel("Accept")
      .setStyle(ButtonStyle.Success),
    new ButtonBuilder()
      .setCustomId("decline")
      .setLabel("Decline")
      .setStyle(ButtonStyle.Danger)
  );

  await channel.send({ embeds: [embed], components: [row] });
}

client.on("interactionCreate", async interaction => {
  if (!interaction.isButton()) return;

  if (interaction.customId === "accept") {
    await interaction.reply({ content: "✅ Marked as interested", ephemeral: true });
  }

  if (interaction.customId === "decline") {
    await interaction.reply({ content: "❌ Marked as declined", ephemeral: true });
  }
});

client.login(TOKEN);
