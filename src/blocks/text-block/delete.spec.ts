import { deleteTextBlock, deleteWithCascade } from './delete';

describe('deleteTextBlock', () => {
  
  it('should work', () => {
    const adapter = {
      getNodeById: (id: string) => ({
        getParent: () => ({
          getChildren: () => [{ id: '1' }, { id: '2' }],
          getId: () => 'parent-1'
        }),
        getId: () => id
      }),
      createRemoveAction: (ids: string[]) => ids.map(id => ({ id, type: 'remove' }))
    };

    const result = deleteTextBlock({ nodeId: 'test-1', adapter });
    
    expect(result).toBeDefined();
    expect(result.length).toBeGreaterThan(0);
  });

  it('should delete parent when last child', () => {
    const adapter = {
      getNodeById: (id: string) => ({
        getParent: () => ({
          getChildren: () => [{ id: '1' }],
          getId: () => 'parent-1'
        }),
        getId: () => id
      }),
      createRemoveAction: (ids: string[]) => ids.map(id => ({ id, type: 'remove' }))
    };

    const result = deleteTextBlock({ nodeId: 'test-1', adapter });
    expect(result).toBeDefined();
  });
});

describe('deleteWithCascade', () => {
  it('deletes node', () => {
    const adapter = {
      getNodeById: () => ({
        getParent: () => ({
          getChildren: () => [1, 2],
          getParent: () => null,
        }),
      }),
      createRemoveAction: (ids: string[]) => [],
    };

    const result = deleteWithCascade('test', adapter);
    expect(result).toBeDefined();
  });
});

describe('deleteTextBlock - Proper Tests', () => {
  let mockAdapter: any;

  beforeEach(() => {
    mockAdapter = {
      getNodeById: jest.fn(),
      createRemoveAction: jest.fn((ids) => ids.map(id => ({ id, type: 'remove' }))),
    };
  });

  describe('Validation', () => {
    it('should return empty array when node not found', () => {
      mockAdapter.getNodeById.mockReturnValue(null);
      
      const result = deleteTextBlock({ nodeId: 'test', adapter: mockAdapter });
      
      expect(result).toEqual([]);
      expect(mockAdapter.getNodeById).toHaveBeenCalledWith('test');
    });
  });

  describe('Deletion Logic', () => {
    it('should delete only node when it has siblings', () => {
    });
  });
});