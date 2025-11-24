import { QueryNode } from '../core/models/node.model';

export function findTextBlocks(root: QueryNode): QueryNode[] {
  return root.findAll(['.text-block']);
}

export function hasTextBlockClass(node: QueryNode): boolean {
  const classAttr = node.getStringAttribute('class');
  return classAttr && classAttr.includes('text-block');
}

export function getBackgroundColor(node: QueryNode): string | undefined {
  const styleAttr = node.getStringAttribute('style');
  if (styleAttr) {
    const match = styleAttr.match(/background-color:\s*([^;]+)/);
    return match ? match[1] : undefined;
  }
  return undefined;
}

export function countBlocks(root: QueryNode): number {
  const texts = root.findAll('.text-block').length;
  const images = root.findAll('.image-block').length;
  const buttons = root.findAll('.button-block').length;
  return texts + images + buttons;
}

export function getFirstChild(node: QueryNode): QueryNode {
  const children = node.findAll('*');
  return children[0];
}

export function hasClassProper(node: QueryNode, className: string): boolean {
  return node.hasClass(className);
}

export function getStyleProper(node: QueryNode, property: string): string | undefined {
  return node.getStyle(property);
}