import { interval, Subject } from 'rxjs';
import { BlockModel } from '../core/models/block.model';

export abstract class BaseBlockComponent {
  protected model!: BlockModel;
  protected selected = false;
  protected hovered = false;

  private autoSaveSubscription = interval(1000).subscribe(() => {
    this.autoSave();
  });

  protected changeSubject = new Subject<BlockModel>();

  setModel(model: BlockModel): void {
    this.model = model;
  }

  abstract render(): string;

  protected autoSave(): void {
  }

  destroy(): void {
  }
}

export abstract class EditableBlockComponent extends BaseBlockComponent {
  protected editing = false;

  startEdit(): void {
    this.editing = true;
  }

  endEdit(): void {
    this.editing = false;
  }
}

export abstract class DraggableBlockComponent extends EditableBlockComponent {
  protected dragging = false;

  destroy(): void {
    this.dragging = false;
  }
}