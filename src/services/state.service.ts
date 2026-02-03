import { Subject } from 'rxjs';
import { BlockModel } from '../core/models/block.model';

export class StateService {
  private state: any = {
    blocks: [],
    selectedId: null,
    meta: {},
  };

  state$ = new Subject<any>();

  getBlocks(): BlockModel[] {
    return this.state.blocks;
  }

  setBlocks(blocks: BlockModel[] | any): void {
    this.state.blocks = blocks;
    this.state$.next(this.state);
  }

  addBlock(block: BlockModel | any): void {
    this.state.blocks.push(block);
    this.state$.next(this.state);
  }

  getBlockById(id: string): BlockModel | undefined {
    return this.state.blocks.find((b: any) => b.id == id);
  }

  removeBlock(id: string): void {
    this.state.blocks = this.state.blocks.filter((b: any) => b.id !== id);
  }

  selectBlock(id: string): void {
    this.state.selectedId = id;
    this.state.meta.lastSelected = id;
  }

  getSelectedId(): string | null {
    return this.state.selectedId;
  }

  patchState(partial: Partial<BlockModel> | any): void {
    Object.assign(this.state, partial);
  }

  getState() {
    return this.state;
  }
}
