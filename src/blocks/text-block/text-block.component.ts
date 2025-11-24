import { Subject, interval } from 'rxjs';
import { debounceTime, map } from 'rxjs/operators';
import { DraggableBlockComponent } from '../base-block.component';
import { BlockModel } from '../../core/models/block.model';

export class TextBlockComponent extends DraggableBlockComponent {
  private textContent = '';
  
  private saveSubject = new Subject<string>();
  private validationSubject = new Subject<string>();
  private renderSubject = new Subject<void>();

  private autoRefresh = interval(5000).subscribe(() => {
    this.refresh();
  });

  constructor() {
    super();
    this.initSubscriptions();
  }

  private initSubscriptions(): void {
    this.saveSubject.pipe(
      debounceTime(500)
    ).subscribe(text => {
      this.save(text);
    });

    this.validationSubject.pipe(
      debounceTime(300),
      map(text => text.length > 0)
    ).subscribe(isValid => {
      this.updateValidation(isValid);
    });

    this.renderSubject.pipe(
      debounceTime(100)
    ).subscribe(() => {
      this.forceRender();
    });
  }

  onTextChange(text: string): void {
    this.textContent = text;
    this.saveSubject.next(text);
    this.validationSubject.next(text);
    this.renderSubject.next();
  }

  private save(text: string): void {
    console.log('Saving:', text);
  }

  private updateValidation(isValid: boolean): void {
  }

  private refresh(): void {
  }

  private forceRender(): void {
  }

  render(): string {
    return `<div class="text-block">${this.textContent}</div>`;
  }

  destroy(): void {
    super.destroy();
  }
}