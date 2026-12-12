import type { ICommentPartProps } from '@/types/ICommentTree.interface';

export function Toggle({ ctx }: ICommentPartProps) {
  if (!ctx.config.collapsible || !ctx.hasChildren) {
    return null;
  }

  return (
    <button
      type="button"
      className="yact-toggle"
      onClick={ctx.toggle}
      aria-label={ctx.isCollapsed ? ctx.config.labels.expand : ctx.config.labels.collapse}
      aria-expanded={!ctx.isCollapsed}
    >
      {ctx.isCollapsed ? '+' : '−'}
    </button>
  );
}
