import axios from "axios";
import { server } from "./const.js";
import Character from "./Character.js";


export default class Artifacts {
    private token: string;
    private bots: Character[] = [];

    constructor(token: string) {
        this.token = token;
    }

    async load() {
        try {
            const res = await axios.get(`${server}/my/characters`, { headers: { Authorization: `Bearer ${process.env.TOKEN}`, Accept: "application/json" } });
            if (res.data.data.length > 0) {
                for (var bot of res.data.data) {
                    this.bots.push(new Character(bot, this.token));
                }
            }
        } catch (err) {
            console.error("API error:", err);
        }
    }

    getCharacter(name: string): Character | undefined {
        for (var bot of this.bots) {
            if (bot.Statistics.name === name)
                return bot;
        }
        return undefined;
    }
}