import type { ICommentPartProps } from '@/types/ICommentTree.interface';

export function Score({ comment }: ICommentPartProps) {
  if (typeof comment.score !== 'number') {
    return null;
  }
  return <span className="yact-score">{comment.score}</span>;
}
