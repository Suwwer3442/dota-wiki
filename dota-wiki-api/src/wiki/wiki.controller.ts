import { Controller, Get, Param } from '@nestjs/common';
import { DatabaseService } from 'src/shared/database/database.service';
import { OpenDotaService } from 'src/shared/open-dota/open-dota.service';

@Controller('api')
export class WikiController {
    constructor(
        private readonly db: DatabaseService,
        private readonly openDota: OpenDotaService,
    ) { }

    @Get('heroes')
    async getHeroes() {
        const lastUpdate = this.db.getLastUpdated('heroes');
        const now = Date.now();
        const oneDay = 24 * 60 * 60 * 1000;

        if (!lastUpdate || now - lastUpdate > oneDay) {
            console.log('Fetching heroes from OpenDota...');
            try {
                const heroes = await this.openDota.fetchHeroes();

                const toSave = heroes.map((h: any) => ({
                    remote_id: h.id,
                    name: h.localized_name,
                    attribute: h.primary_attr,
                    attack_type: h.attack_type,
                    img_url: `https://api.opendota.com${h.img}`,
                    roles_json: JSON.stringify(h.roles || []),
                    updated_at: now,
                }));

                this.db.saveHeroes(toSave);
            } catch (err) {
                console.error('FAILED to fetch heroes from OpenDota. Using cache.', err.message);
            }
        }

        // Parse roles_json back to array with safety
        const heroes = this.db.getHeroes();
        return heroes.map((h: any) => {
            let roles = [];
            try {
                roles = h.roles_json ? JSON.parse(h.roles_json) : [];
            } catch (e) {
                roles = [];
            }
            return {
                ...h,
                roles
            };
        });
    }

    @Get('items')
    async getItems() {
        const lastUpdate = this.db.getLastUpdated('items');
        const now = Date.now();
        const oneDay = 24 * 60 * 60 * 1000;

        if (!lastUpdate || now - lastUpdate > oneDay) {
            console.log('Fetching items from OpenDota...');
            try {
                const itemsData = await this.openDota.fetchItems();

                const itemsArray = Object.entries(itemsData)
                    .map(([key, value]: [string, any]) => ({ ...value, internal_name: key }))
                    .filter((i: any) => i.id && i.cost !== undefined);

                const toSave = itemsArray.map((i: any) => ({
                    remote_id: i.id,
                    name: i.dname,
                    internal_name: i.internal_name,
                    cost: i.cost,
                    description: i.notes || '',
                    img_url: `https://api.opendota.com${i.img}`,
                    updated_at: now,
                }));

                this.db.saveItems(toSave);
            } catch (err) {
                console.error('FAILED to fetch items from OpenDota. Using cache.', err.message);
            }
        }

        return this.db.getItems();
    }

    @Get('rankings/:heroId')
    async getHeroRankings(@Param('heroId') heroId: string) {
        return this.openDota.fetchHeroRankings(heroId);
    }

    @Get('items/:itemName/heroes')
    async getItemHeroes(@Param('itemName') itemName: string) {
        return this.openDota.fetchItemTopHeroes(itemName);
    }
}
