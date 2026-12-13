import type { Repository } from '@n8n/typeorm';

interface Report2 { id: string }

export class Report2Service {
  constructor(private readonly reports: Repository<Report2>) {}

  async count() {
    return await this.reports.count();
  }
}
