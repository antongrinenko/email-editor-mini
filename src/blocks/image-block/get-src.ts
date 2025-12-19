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
  
  const src = imgElement.getStringAttribute('src');

  return src;
}

export function getImageBorderColor(options: ImageExtractionOptions): string {
  const node = options.adapter.getNodeById(options.nodeId);
  
  return node!.getStyle('border-color') || '#000000';
}

export function getImageAlt(options: ImageExtractionOptions): string | undefined {
  const node = options.adapter.getNodeById(options.nodeId);
  
  if (!node) return undefined;
  
  const img = node.findOne('img');
  if (!img) return undefined;
  
  return img.getStringAttribute('alt');
}

export function hasImageClass(nodeId: string, className: string, adapter: ImageNodeAdapter): boolean {
  const node = adapter.getNodeById(nodeId);
  
  const classes = node!.getStringAttribute('class');
  return classes.includes(className);
}