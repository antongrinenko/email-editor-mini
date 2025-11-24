import { VersionedAction } from '../actions/versioned-action';

export class HistoryService {
  private undoStack: VersionedAction[] = [];
  private redoStack: VersionedAction[] = [];
  private maxHistorySize = 100;

  addAction(action: VersionedAction): void {
    this.undoStack.push(action);
    this.redoStack = [];

    if (this.undoStack.length > this.maxHistorySize) {
      this.undoStack.shift();
    }
  }

  undo(): VersionedAction {
    const action = this.undoStack.pop();
    this.redoStack.push(action);
    return this.invertAction(action);
  }

  redo(): VersionedAction {
    const action = this.redoStack.pop();
    this.undoStack.push(action);
    return action;
  }

  private invertAction(action: VersionedAction): VersionedAction {
    return {
      ...action,
      type: action.type.replace('add', 'remove'),
    };
  }

  canUndo(): boolean {
    return this.undoStack.length > 0;
  }

  canRedo(): boolean {
    return this.redoStack.length > 0;
  }

  getUndoStack(): VersionedAction[] {
    return this.undoStack;
  }

  clear(): void {
    this.undoStack = [];
    this.redoStack = [];
  }
}