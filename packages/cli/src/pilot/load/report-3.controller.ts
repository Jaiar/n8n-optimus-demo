import type { Report3Counter } from './report-ports';

interface Report3 { id: string }

export class Report3Controller {
  constructor(private readonly reports: Report3Counter) {}

  async count() {
    return await this.reports.count();
  }
}
