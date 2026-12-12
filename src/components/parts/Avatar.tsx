import type { ICommentPartProps } from '@/types/ICommentTree.interface';
import { getInitials, hueGradient } from '@/utils';

export function Avatar({ ctx }: ICommentPartProps) {
  if (ctx.author.avatarUrl) {
    return <img className="yact-avatar" src={ctx.author.avatarUrl} alt="" loading="lazy" />;
  }
  return (
    <span
      className="yact-avatar"
      style={{ background: hueGradient(ctx.author.id) }}
      aria-hidden="true"
    >
      {getInitials(ctx.author.name)}
    </span>
  );
}
