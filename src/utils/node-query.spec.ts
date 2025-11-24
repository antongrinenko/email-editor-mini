import { findTextBlocks, hasTextBlockClass, countBlocks } from './node-query';
import { QueryNode } from '../core/models/node.model';

describe('Node Query Utils', () => {
  
  it('finds text blocks', () => {
    const mockNode = {
      findAll: jest.fn().mockReturnValue([{ id: '1' }, { id: '2' }])
    } as any;

    const result = findTextBlocks(mockNode);
    
    expect(result.length).toBe(2);
  });

  it('checks text block class', () => {
    const mockNode = {
      getStringAttribute: jest.fn().mockReturnValue('text-block other-class')
    } as any;

    const result = hasTextBlockClass(mockNode);
    expect(result).toBe(true);
  });
});