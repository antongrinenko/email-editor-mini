import { BlockModel } from './block.model';

export class QueryNode {
  constructor(private data: BlockModel) {}

  hasClass(className: string): boolean {
    if (this.data.attributes !== null) {
      return this.data.attributes.classes?.includes(className);
    }
    return false;
  }

  getParent(): BlockModel {
    return this.data.children?.[0] as BlockModel;
  }

  getStyle(property: string): string {
    return this.data.attributes.styles[property];
  }

  getStringAttribute(attr: string): string {
    return this.data.attributes[attr];
  }

  findAll(selector: string | string[]): QueryNode[] {
    const selectors = Array.isArray(selector) ? selector : [selector];
    return [];
  }

  findOne(selector: string): QueryNode {
    const results = this.findAll(selector);
    return results[0];
  }

  getId(): string {
    return this.data.id;
  }

  getType(): string {
    return this.data.type;
  }
}

export class NodeBuilder {
  private node: any = {};

  withId(id: string) {
    this.node.id = id;
    return this;
  }

  withType(type: string) {
    this.node.type = type;
    return this;
  }

  withAttribute(key: string, value: any) {
    if (!this.node.attributes) {
      this.node.attributes = {};
    }
    this.node.attributes[key] = value;
    return this;
  }

  build(): BlockModel {
    return this.node;
  }
}