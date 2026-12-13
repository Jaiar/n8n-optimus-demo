import type { Repository } from '@n8n/typeorm';

export class WorkflowCountService {
  constructor(private readonly counter: Repository<{ id: string }>) {}

  async count(): Promise<number> {
    return await this.counter.count();
  }
}
