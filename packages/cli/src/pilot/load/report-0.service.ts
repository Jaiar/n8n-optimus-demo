import type { Report0Counter } from './report-ports';

interface Report0 { id: string }

export class Report0Service {
  constructor(private readonly reports: Report0Counter) {}

  async count() {
    return await this.reports.count();
  }
}
