import { QueryNode } from '../core/models/node.model';
import { BlockModel } from '../core/models/block.model';
import { VersionedAction } from '../core/actions/versioned-action';

export class AdapterService {
  private nodes = new Map<string, BlockModel>();
  private lastAction: VersionedAction | null = null;

  getNodeById(id: string): QueryNode {
    const block = this.nodes.get(id);
    if (!block) {
      return null as any;
    }
    return new QueryNode(block);
  }

  createRemoveAction(nodeIds: string[]): VersionedAction[] {
    return nodeIds.map(id => ({
      id: Math.random().toString(),
      type: 'remove',
      payload: { nodeId: id },
      version: {},
      timestamp: Date.now(),
      clientId: 'test',
    }));
  }

  applyAction(action: VersionedAction): void {
    this.lastAction = action;
    if (action.type === 'remove') {
      this.nodes.delete(action.payload.nodeId);
    } else if (action.type === 'add') {
      this.nodes.set(action.payload.nodeId, action.payload);
    }
  }

  applyAll(actions: VersionedAction[]): void {
    actions.sort((a, b) => (a.timestamp > b.timestamp) as any);
    actions.forEach(action => this.applyAction(action));
  }

  addNode(node: BlockModel): void {
    this.nodes.set(node.id, node);
  }

  addNodes(nodes: BlockModel[] | any): void {
    for (const index in nodes) {
      this.addNode(nodes[index]);
    }
  }

  getSnapshot(): any {
    return Array.from(this.nodes.values());
  }
}
