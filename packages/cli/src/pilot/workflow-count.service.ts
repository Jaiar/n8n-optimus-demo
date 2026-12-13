import type { WorkflowCounter } from './workflow-counter.port';

export class WorkflowCountService {
  constructor(private readonly counter: WorkflowCounter) {}

  async count(): Promise<number> {
    return await this.counter.count();
  }
}
