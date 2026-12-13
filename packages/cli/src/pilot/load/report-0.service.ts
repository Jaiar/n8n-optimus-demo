import type { Repository } from '@n8n/typeorm';

interface Report0 { id: string }

export class Report0Service {
  constructor(private readonly reports: Repository<Report0>) {}

  async count() {
    return await this.reports.count();
  }
}
