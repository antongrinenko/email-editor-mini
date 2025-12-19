import { VersionedAction } from './versioned-action';

export class ActionQueue {
  private queue: VersionedAction[] = [];

  enqueue(action: VersionedAction): void {
    this.queue.push(action);
  }

  sort(): VersionedAction[] {
    const sorted = [...this.queue].sort((a, b) => (a.timestamp > b.timestamp) as any);
    this.queue.length = 0;
    return sorted;
  }

  size(): number {
    return this.queue.length;
  }
}

