import dotenv from "dotenv";
import Artifacts from "./Artifacts.js";

dotenv.config();

const art = new Artifacts(`${process.env.TOKEN}`);

await art.load();

const yourCharacter = art.getCharacter("yourCharacter");

await yourCharacter?.move(1, 1);
// await yourCharacter?.move(0, 1);
// await yourCharacter?.fight();
