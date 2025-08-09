import axios, { AxiosError } from "axios";
import { server } from "./const.js";

export default class Character {
    private stats: Statistics;
    private token: string;
    private on_cooldown: boolean = false;

    constructor(stats: Statistics, token?: string) {
        this.stats = stats;
        if (token !== undefined && typeof token !== "string")
            throw new Error("Invalid 'token' parameter.");
        this.token = token ?? "";
    }

    async move(x: number, y: number): Promise<boolean> {
        try {
            if (this.on_cooldown)
                throw new CooldownError();
            const res = await axios.post(
                `${server}/my/${this.stats.name}/action/move`,
                { x: x, y: y },
                {
                    headers: { Authorization: `Bearer ${this.token}`, Accept: "application/json", 'Content-Type': "application/json" }
                }
            );
            this.setInactive();

            setTimeout(this.setActive, res.data.data.cooldown.remaining_seconds * 1000);
            return true;
        }
        catch (err) {
            if (axios.isAxiosError(err)) {
                console.error(`${this.stats.name}: ${err.response?.data.error.message}`);
                return false;
            }
            else if (err instanceof CooldownError) {
                console.error(`${this.stats.name}: ${err.message}`);
                return false;
            }
            else {
                console.error(`${this.stats.name}: ${err}`)
                return false;
            }
        }
    }

    async fight(): Promise<boolean> {
        try {
            if (this.on_cooldown)
                throw new CooldownError();
            const res = await axios.post(
                `${server}/my/${this.stats.name}/action/fight`,
                undefined,
                {
                    headers: { Authorization: `Bearer ${this.token}`, Accept: "application/json", 'Content-Type': "application/json" }
                }
            );
            this.setInactive();

            setTimeout(this.setActive, res.data.data.cooldown.remaining_seconds * 1000);
            return true;
        }
        catch (err) {
            if (axios.isAxiosError(err)) {
                console.error(`${this.stats.name}: ${err.response?.data.error.message}`);
                return false;
            }
            else if (err instanceof CooldownError) {
                console.error(`${this.stats.name}: ${err.message}`);
                return false;
            }
            else {
                console.error(`${this.stats.name}: ${err}`)
                return false;
            }
        }
    }

    async rest(): Promise<boolean> {
        try {
            if (this.on_cooldown)
                throw new CooldownError();
            const res = await axios.post(
                `${server}/my/${this.stats.name}/action/rest`,
                undefined,
                {
                    headers: { Authorization: `Bearer ${this.token}`, Accept: "application/json", 'Content-Type': "application/json" }
                }
            );
            this.setInactive();

            setTimeout(this.setActive, res.data.data.cooldown.remaining_seconds * 1000);
            return true;
        }
        catch (err) {
            if (axios.isAxiosError(err)) {
                console.error(`${this.stats.name}: ${err.response?.data.error.message}`);
                return false;
            }
            else if (err instanceof CooldownError) {
                console.error(`${this.stats.name}: ${err.message}`);
                return false;
            }
            else {
                console.error(`${this.stats.name}: ${err}`)
                return false;
            }
        }
    }

    private setInactive() {
        this.on_cooldown = true;
    }
    private setActive() {
        this.on_cooldown = false;
    }

    get Statistics() {
        return this.stats;
    }
}

interface Statistics {
    name: string;
    inventory: Inventory;
    // autres propriétés...
}

interface Inventory {
    slots: Slot[];
}

interface Slot {
    slot: number; // ID
    code: string; // Item code
    quantity: number;
}

class CooldownError extends Error {
    constructor() {
        super("I'm on cooldown!");
    }
}