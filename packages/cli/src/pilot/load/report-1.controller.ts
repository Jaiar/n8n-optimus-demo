import type { Report1Counter } from './report-ports';

interface Report1 { id: string }

export class Report1Controller {
  constructor(private readonly reports: Report1Counter) {}

  async count() {
    return await this.reports.count();
  }
}
