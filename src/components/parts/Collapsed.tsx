import type { ICommentPartProps } from '@/types/ICommentTree.interface';

export function Collapsed({ ctx }: ICommentPartProps) {
  return (
    <div className="yact-collapsed">
      <span className="yact-author">{ctx.author.name}</span>
      <span className="yact-hidden">{ctx.config.labels.hiddenReplies(ctx.hiddenCount)}</span>
    </div>
  );
}
