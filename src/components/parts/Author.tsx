import type { ICommentPartProps } from '@/types/ICommentTree.interface';

export function Author({ ctx }: ICommentPartProps) {
  return (
    <span className="yact-author">
      {ctx.author.name}
      {ctx.author.isOp && <em className="yact-badge">{ctx.config.labels.op}</em>}
      {ctx.author.flair && <em className="yact-flair">{ctx.author.flair}</em>}
    </span>
  );
}
