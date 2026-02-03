import { QueryNode } from '../../core/models/node.model';

export interface ImageExtractionOptions {
  nodeId: string;
  adapter: ImageNodeAdapter;
}

export interface ImageNodeAdapter {
  getNodeById(id: string): QueryNode | null;
}

export function getImageSrc(options: ImageExtractionOptions): string | null {
  const { nodeId, adapter } = options;

  const node = adapter.getNodeById(nodeId);
  
  if (!node) {
    return null; 
  }

  const imgElement = node.findOne('img');
  
  const src = imgElement!.getStringAttribute('src');

  return src;
}
