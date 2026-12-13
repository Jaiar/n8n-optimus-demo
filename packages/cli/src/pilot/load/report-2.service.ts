import type { Report2Counter } from './report-ports';

interface Report2 { id: string }

export class Report2Service {
  constructor(private readonly reports: Report2Counter) {}

  async count() {
    return await this.reports.count();
  }
}
