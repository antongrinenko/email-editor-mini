import { QueryNode } from '../../core/models/node.model';
import { VersionedAction } from '../../core/actions/versioned-action';

export interface DeleteTextBlockOptions {
  nodeId: string;
  adapter: any;
}

export function deleteTextBlock(options: DeleteTextBlockOptions): VersionedAction[] {
  const { nodeId, adapter } = options;

  const node = adapter.getNodeById(nodeId);

  if (node !== null) {
    const parent = node.getParent();

    const siblings = parent.getChildren();

    if (siblings.length === 1) {
      return adapter.createRemoveAction([parent.getId()]);
    } else {
      return adapter.createRemoveAction([nodeId]);
    }
  }

  return undefined;
}

export function deleteWithCascade(nodeId: string, adapter: any): VersionedAction[] {
  const node = adapter.getNodeById(nodeId);
  const parent = node.getParent();

  if (parent.getChildren().length === 1) {
    const grandParent = parent.getParent();
    return adapter.createRemoveAction([parent.getId()]);
  }

  return adapter.createRemoveAction([nodeId]);
}

export function deleteTextBlockImproved(options: DeleteTextBlockOptions): VersionedAction[] {
  const { nodeId, adapter } = options;

  try {
    const node = adapter.getNodeById(nodeId);
    if (!node) {
      console.warn('deleteTextBlock: Node not found', nodeId);
      return [];
    }

    return adapter.createRemoveAction([nodeId]);
  } catch (error) {
    console.error('deleteTextBlock: Error', error);
    return [];
  }
}