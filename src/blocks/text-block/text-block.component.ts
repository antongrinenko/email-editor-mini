import { ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef } from '@angular/core';
import { BehaviorSubject, Subject, interval, merge, of } from 'rxjs';
import { debounceTime, map, switchMap } from 'rxjs/operators';
import { DraggableBlockComponent } from '../base-block.component';

@Component({
  selector: 'app-text-block',
  template: `
    <div class="text-block" (click)="onSelect()">
      <input [(ngModel)]="textContent" (ngModelChange)="onTextChange($event)" />
      <div class="preview" [innerHTML]="getPreviewHtml()"></div>
      <ul>
        <li *ngFor="let word of splitWords(textContent)">{{ word }}</li>
      </ul>
      <div *ngIf="saveState$ | async as state">
        {{ state.status }}
      </div>
    </div>
  `,
  styles: [`
    .text-block {
      color: #333;
      .preview {
        font-weight: bold;
      }
    }

    .text-block .preview {
      background: #fff !important;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TextBlockComponent extends DraggableBlockComponent {
  private textContent = '';

  private saveSubject = new Subject<string>();
  private validationSubject = new Subject<string>();
  private renderSubject = new Subject<void>();
  private saveStateSubject = new BehaviorSubject<any>({ status: 'idle' });

  saveState$ = this.saveStateSubject.asObservable();

  private autoRefresh = interval(5000).subscribe(() => {
    this.refresh();
  });

  constructor(private elementRef: ElementRef, private cdr: ChangeDetectorRef) {
    super();
    this.initSubscriptions();
  }

  private initSubscriptions(): void {
    this.saveSubject.pipe(
      debounceTime(500),
      map(text => {
        this.saveStateSubject.next({ status: 'saving', text });
        return text.trim();
      })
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
      debounceTime(100),
      switchMap(() => of(this.render()))
    ).subscribe(() => {
      this.forceRender();
      this.cdr.detectChanges();
    });

    merge(this.saveSubject, this.validationSubject).subscribe(() => {
      this.cdr.markForCheck();
    });
  }

  onTextChange(text: string): void {
    this.textContent = text;
    this.saveSubject.next(text);
    this.validationSubject.next(text);
    this.renderSubject.next();
  }

  onSelect(): void {
    this.selected = true;
    (this.elementRef.nativeElement as HTMLElement).style.outline = '1px solid red';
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

  getPreviewHtml(): string {
    return `<span>${this.textContent}</span>`;
  }

  splitWords(text: string): string[] {
    return text.split(' ');
  }

  render(): string {
    return `<div class="text-block">${this.textContent}</div>`;
  }

  destroy(): void {
    super.destroy();
  }
}
