import type { ICommentPartProps } from '@/types/ICommentTree.interface';

export function Rail({ ctx }: ICommentPartProps) {
  return (
    <button
      type="button"
      className="yact-rail"
      disabled={!ctx.config.collapsible || !ctx.hasChildren}
      aria-label={ctx.isCollapsed ? ctx.config.labels.expand : ctx.config.labels.collapse}
      onClick={ctx.toggle}
    />
  );
}
