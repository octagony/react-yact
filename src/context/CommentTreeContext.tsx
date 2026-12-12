import { ICommentTreeConfig, ICommentTreeProviderProps } from '@/types/ICommentTree.interface';
import { DEFAULT_CONFIG } from '@/utils/constants';
import { createContext, useContext, useMemo } from 'react';

const CommentTreeContext = createContext<ICommentTreeConfig>(DEFAULT_CONFIG);

export function CommentTreeProvider({ children, ...overrides }: ICommentTreeProviderProps) {
  const parent = useContext(CommentTreeContext);

  const config = useMemo<ICommentTreeConfig>(() => {
    const merged = { ...parent, ...overrides };
    if (overrides.labels) {
      merged.labels = { ...parent.labels, ...overrides.labels };
    }
    return merged;
  }, [parent, overrides]);

  return <CommentTreeContext.Provider value={config}>{children}</CommentTreeContext.Provider>;
}

export function useCommentTreeConfig(): ICommentTreeConfig {
  return useContext(CommentTreeContext);
}
