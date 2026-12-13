import type { Report1Repository } from '@n8n/db';

interface Report1 { id: string }

export class Report1Controller {
  constructor(private readonly reports: Report1Repository) {}

  async count() {
    return await this.reports.count();
  }
}
