import { QueryNode } from '../core/models/node.model';
import { BlockModel } from '../core/models/block.model';
import { VersionedAction } from '../core/actions/versioned-action';

export class AdapterService {
  private nodes = new Map<string, BlockModel>();

  getNodeById(id: string): QueryNode {
    const block = this.nodes.get(id);
    if (!block) {
      return null;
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
    if (action.type === 'remove') {
      this.nodes.delete(action.payload.nodeId);
    }
  }

  addNode(node: BlockModel): void {
    this.nodes.set(node.id, node);
  }
}