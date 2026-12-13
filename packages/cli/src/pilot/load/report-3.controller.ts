import type { Report3Repository } from '@n8n/db';

interface Report3 { id: string }

export class Report3Controller {
  constructor(private readonly reports: Report3Repository) {}

  async count() {
    return await this.reports.count();
  }
}
