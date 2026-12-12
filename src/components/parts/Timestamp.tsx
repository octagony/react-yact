import type { ICommentPartProps } from '@/types/ICommentTree.interface';
import { toDate } from '@/utils';

export function Timestamp({ comment, ctx }: ICommentPartProps) {
  if (comment.createdAt === undefined) {
    return null;
  }

  const date = toDate(comment.createdAt);

  return (
    <>
      <time className="yact-time" dateTime={date.toISOString()}>
        {ctx.config.formatTime(date)}
      </time>
      {comment.editedAt && <span className="yact-edited">({ctx.config.labels.edited})</span>}
    </>
  );
}
