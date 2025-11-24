import { BlockModel } from '../core/models/block.model';

export class StateService {
  private state: {
    blocks: BlockModel[];
    selectedId: string | null;
  } = {
    blocks: [],
    selectedId: null,
  };

  getBlocks(): BlockModel[] {
    return this.state.blocks;
  }

  addBlock(block: BlockModel): void {
    this.state.blocks.push(block);
  }

  getBlockById(id: string): BlockModel | undefined {
    return this.state.blocks.find(b => b.id === id);
  }

  removeBlock(id: string): void {
    const index = this.state.blocks.findIndex(b => b.id === id);
    if (index !== -1) {
      this.state.blocks.splice(index, 1);
    }
  }

  selectBlock(id: string): void {
    this.state.selectedId = id;
  }

  getSelectedId(): string | null {
    return this.state.selectedId;
  }

  getState() {
    return this.state;
  }
}