import { Controller, Get, Param, BadRequestException } from '@nestjs/common';
import { PlayerService } from './player.service';

@Controller('api')
export class PlayerController {
    constructor(private readonly playerService: PlayerService) { }

    @Get('player/:steamId')
    async getPlayer(@Param('steamId') steamId: string) {
        if (!/^\d+$/.test(steamId)) {
            throw new BadRequestException('Invalid Steam ID');
        }
        const result = await this.playerService.getPlayerStats(steamId);
        console.log(`[PlayerController] Sending data for ${steamId}:`, JSON.stringify(result).substring(0, 200) + '...');
        return result;
    }

}
