import { Injectable, HttpException } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class OpenDotaService {
    private readonly BASE_URL = 'https://api.opendota.com/api';

    constructor() { }

    async fetchHeroes() {
        try {
            const { data } = await axios.get(`${this.BASE_URL}/heroStats`);
            return data;
        } catch (error) {
            throw new HttpException('Failed to fetch heroes from OpenDota', 502);
        }
    }

    async fetchItems() {
        try {
            const { data } = await axios.get(`${this.BASE_URL}/constants/items`);
            return data;
        } catch (error) {
            throw new HttpException('Failed to fetch items from OpenDota', 502);
        }
    }

    async fetchPlayer(steamId: string) {
        try {
            const { data } = await axios.get(`${this.BASE_URL}/players/${steamId}`);
            return data;
        } catch (error) {
            throw new HttpException(`Failed to fetch player ${steamId}`, 404);
        }
    }

    async fetchPlayerWL(steamId: string) {
        try {
            const { data } = await axios.get(`${this.BASE_URL}/players/${steamId}/wl`);
            return data;
        } catch (error) {
            throw new HttpException(`Failed to fetch player WL ${steamId}`, 404);
        }
    }

    async fetchPlayerRecentMatches(steamId: string) {
        try {
            const { data } = await axios.get(`${this.BASE_URL}/players/${steamId}/recentMatches`);
            return data;
        } catch (error) {
            throw new HttpException(`Failed to fetch recent matches for ${steamId}`, 404);
        }
    }

    async fetchPlayerTotals(steamId: string) {
        try {
            const { data } = await axios.get(`${this.BASE_URL}/players/${steamId}/totals`);
            return data;
        } catch (error) {
            throw new HttpException(`Failed to fetch totals for ${steamId}`, 404);
        }
    }

    async fetchPlayerHeroes(steamId: string) {
        try {
            const { data } = await axios.get(`${this.BASE_URL}/players/${steamId}/heroes`);
            return data;
        } catch (error) {
            throw new HttpException(`Failed to fetch player heroes for ${steamId}`, 404);
        }
    }

    async fetchPlayerRecords(steamId: string) {
        try {
            const { data } = await axios.get(`${this.BASE_URL}/players/${steamId}/records`);
            return data;
        } catch (error) {
            console.error(`Failed to fetch records for ${steamId}`, error.message);
            return []; // Return empty array on failure to avoid breaking the flow
        }
    }

    async fetchHeroRankings(heroId: string) {
        try {
            const { data } = await axios.get(`${this.BASE_URL}/rankings?hero_id=${heroId}`);
            return data;
        } catch (error) {
            console.error(`Failed to fetch rankings for hero ${heroId}`, error.message);
            return { rankings: [] };
        }
    }


    async fetchItemTopHeroes(itemName: string) {
        try {
            const { data } = await axios.get(`${this.BASE_URL}/scenarios/itemTimings?item=${itemName}`);

            const heroStats: Record<number, number> = {};

            data.forEach((entry: any) => {
                const heroId = entry.hero_id;
                const games = parseInt(entry.games);
                if (heroStats[heroId]) {
                    heroStats[heroId] += games;
                } else {
                    heroStats[heroId] = games;
                }
            });

            // unique heroes with total games
            const sortedHeroes = Object.entries(heroStats)
                .sort(([, a], [, b]) => b - a)
                .slice(0, 3)
                .map(([heroId, games]) => ({ hero_id: parseInt(heroId), games }));

            return sortedHeroes;
        } catch (error) {
            console.error(`Failed to fetch top heroes for item ${itemName}`, error.message);
            return [];
        }
    }

    async refreshPlayer(steamId: string) {
        try {
            await axios.post(`${this.BASE_URL}/players/${steamId}/refresh`);
        } catch (error) {
            console.error(`Failed to refresh player ${steamId}`, error.message);
            // We don't throw here to allow flow to continue, just logging
        }
    }
}
