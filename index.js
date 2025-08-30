const { Client } = require("discord.js-selfbot-v13");

const token = process.env.DISCORD_TOKEN;

const AUTHORIZED_USER_ID = process.env.AUTHORIZED_USER_ID;

const client = new Client();

client.on("ready", () => {
	console.log(`Connecté en tant que ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {
	if (!message.content.startsWith("nassclear")) return;

	if (message.author.id !== AUTHORIZED_USER_ID) return;

	const args = message.content.slice(9).trim().split(/ +/);

	let numMessages = 0;

	if (args.length > 0 && args[0] !== "") {
		const parsed = parseInt(args[0]);
		if (!isNaN(parsed) && parsed > 0) {
			numMessages = parsed;
		}
	}

	numMessages += 1;

	try {
		const fetchedMessages = await message.channel.messages.fetch({
			limit: 100,
		});

		const userMessages = fetchedMessages
			.filter((msg) => msg.author.id === AUTHORIZED_USER_ID)
			.first(numMessages);

		let deletedCount = 0;

		for (const msg of userMessages) {
			try {
				if (!msg.system) {
					await msg.delete();
					deletedCount++;

					await new Promise((resolve) => setTimeout(resolve, 500));
				}
			} catch (error) {
				continue;
			}
		}

		console.log(`${deletedCount} messages supprimés`);
	} catch (error) {
		console.error("Erreur lors de la suppression des messages:", error);
	}
});

if (!token) {
	console.error("ERREUR: Variable d'environnement DISCORD_TOKEN non définie!");
	process.exit(1);
}

client.login(token).catch(console.error);
