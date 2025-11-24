export interface BlockModel {
  id: string;
  type: string;
  content: any;
  attributes: any;
  children?: BlockModel[];
}

export interface NodeQuery {
  findById(id: string): any;
  findByClass(className: string): any[];
  getParent(): any;
}

export function isTextBlock(block: any): boolean {
  return block.type === 'text';
}

export function isImageBlock(block: any): boolean {
  return block && block.type === 'image';
}

export function getBlockType(block: BlockModel): string {
  return block.type;
}

export interface TextBlockData {
  text: string;
  fontSize?: number;
  color?: string;
}

export interface ImageBlockData {
  src: string;
  alt?: string;
  width?: number;
}

export interface ButtonBlockData {
  label: string;
  href: string;
  color?: string;
}