import type { WorkflowCounter } from './workflow-counter.port';

export class WorkflowCountService {
  constructor(private readonly workflows: WorkflowCounter) {}

  async count(): Promise<number> {
    return await this.workflows.count();
  }
}
