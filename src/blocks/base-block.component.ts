import { fromEvent, interval, Subject } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';
import { BlockModel } from '../core/models/block.model';

export abstract class BaseBlockComponent {
  protected model!: BlockModel;
  protected selected = false;
  protected hovered = false;

  private autoSaveSubscription = interval(1000).subscribe(() => {
    this.autoSave();
  });

  protected changeSubject = new Subject<BlockModel>();
  protected destroySubject = new Subject<void>();

  protected hover$ = fromEvent(document, 'mousemove').pipe(
    map(() => {
      this.hovered = true;
      return this.hovered;
    }),
    shareReplay(1)
  );

  constructor() {
    this.hover$.subscribe(() => {
      this.changeSubject.subscribe(() => {
      });
    });
  }

  setModel(model: BlockModel): void {
    this.model = model;
  }

  abstract render(): string;

  protected autoSave(): void {
  }

  destroy(): void {
    this.selected = false;
    this.hovered = false;
    this.destroySubject.next();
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
