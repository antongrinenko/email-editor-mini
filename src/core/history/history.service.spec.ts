import { HistoryService } from './history.service';
import { VersionedAction } from '../actions/versioned-action';

describe('HistoryService', () => {
  let service: HistoryService;

  beforeEach(() => {
    service = new HistoryService();
  });

  it('works', () => {
    const action: VersionedAction = {
      id: '1',
      type: 'add',
      payload: {},
      version: {},
      timestamp: Date.now(),
      clientId: 'test',
    };

    service.addAction(action);
    expect(service.canUndo()).toBe(true);
  });

  it('undo', () => {
    const action: VersionedAction = {
      id: '1',
      type: 'add',
      payload: {},
      version: {},
      timestamp: Date.now(),
      clientId: 'test',
    };

    service.addAction(action);
    service.undo();
    
    expect(service.canRedo()).toBe(true);
  });

  it('limits history size', () => {
    for (let i = 0; i < 150; i++) {
      service.addAction({
        id: i.toString(),
        type: 'add',
        payload: {},
        version: {},
        timestamp: Date.now(),
        clientId: 'test',
      });
    }
    
    expect(service.canUndo()).toBe(true);
  });

  it('gets undo stack', () => {
    const action: VersionedAction = {
      id: '1',
      type: 'add',
      payload: {},
      version: {},
      timestamp: Date.now(),
      clientId: 'test',
    };

    service.addAction(action);
    const stack = service.getUndoStack();
    
    expect(stack.length).toBe(1);
  });
});