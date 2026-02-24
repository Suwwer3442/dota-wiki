import { Controller, Post, Body, Get } from '@nestjs/common';
import { DatabaseService } from 'src/shared/database/database.service';

@Controller('api/admin')
export class AdminController {
    private reports: any[] = [];
    private loginLogs: any[] = [];
    private searchHistory: any[] = [];

    constructor(private readonly db: DatabaseService) { }

    @Post('report')
    async reportError(@Body() report: any) {
        const timestampedReport = {
            ...report,
            timestamp: new Date().toISOString()
        };

        if (report.type === 'search') {
            this.searchHistory.unshift(timestampedReport);
            if (this.searchHistory.length > 100) this.searchHistory.pop();
        } else if (report.type === 'login') {
            this.loginLogs.unshift(timestampedReport);
            if (this.loginLogs.length > 100) this.loginLogs.pop();
        } else {
            this.reports.unshift(timestampedReport);
            if (this.reports.length > 100) this.reports.pop();
        }

        return { status: 'recorded' };
    }

    @Get('logs')
    async getLogs() {
        return {
            reports: this.reports,
            loginLogs: this.loginLogs,
            searchHistory: this.searchHistory,
            system: {
                db_status: 'OK',
                uptime: process.uptime()
            }
        };
    }
}
