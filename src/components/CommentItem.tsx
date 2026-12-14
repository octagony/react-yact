import type { CSSProperties } from 'react';
import { useCommentTreeConfig } from '@/context/CommentTreeContext';
import { countDescendants, pickByDepth } from '@/utils';
import { ICommentAuthor } from '@/types/IComments.interface';
import { ICommentSlotContext, TCommentPart, TCommentSlot } from '@/types/ICommentTree.interface';
import { ICommentItemProps } from '@/types/ICommentItem.interface';
import { Toggle } from '@/components/parts/Toggle';
import { Collapsed } from '@/components/parts/Collapsed';
import { Avatar } from '@/components/parts/Avatar';
import { Author } from '@/components/parts/Author';
import { Timestamp } from '@/components/parts/Timestamp';
import { Score } from '@/components/parts/Score';
import { MIN_RAIL, TOGGLE_SIZE } from '@/utils/constants';

export function CommentItem({
  comment,
  depth,
  isFirst = false,
  isLast = false,
  collapsed,
  onToggle,
}: ICommentItemProps) {
  const config = useCommentTreeConfig();
  const children = comment.children ?? [];
  const isCollapsed = collapsed.has(comment.id);
  const hasChildren = children.length > 0;
  const canCollapse = config.collapsible && hasChildren;
  const atDepthLimit = depth >= config.maxDepth;
  const isNested = depth > 0;
  const minRail = Math.max(MIN_RAIL, config.toggleGap + TOGGLE_SIZE);
  const indent = atDepthLimit ? minRail : Math.max(config.indent, minRail);
  const palette = config.threadPalette;
  const colored = palette && palette.length > 0;
  const showLine = !isCollapsed && hasChildren;

  const author: ICommentAuthor =
    typeof comment.author === 'string'
      ? { id: comment.author, name: comment.author }
      : comment.author;

  const ctx: ICommentSlotContext = {
    author,
    depth,
    isCollapsed,
    hasChildren,
    hiddenCount: countDescendants(comment),
    atDepthLimit,
    config,
    toggle: () => onToggle(comment.id),
  };

  const part = (slot: TCommentSlot | undefined, Default: TCommentPart) =>
    slot ? slot(comment, ctx) : <Default comment={comment} ctx={ctx} />;

  const spineClass = [
    'yact-spine',
    isFirst ? 'yact-spine--first' : '',
    isLast ? 'yact-spine--last' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const itemStyle = {
    '--yact-depth': String(depth),
    '--yact-indent': `${indent}px`,
    '--yact-thread': colored ? pickByDepth(depth, palette) : 'var(--yact-line)',
    '--yact-parent-thread': colored
      ? pickByDepth(Math.max(depth - 1, 0), palette)
      : 'var(--yact-line)',
    '--yact-thread-width': config.renderThreadLine ? '0px' : undefined,
  } as CSSProperties;

  return (
    <li className="yact-item" data-depth={depth} data-leaf={!hasChildren} style={itemStyle}>
      {isNested && <span className={spineClass} aria-hidden="true" />}

      <div className="yact-rail">
        {config.renderThreadLine
          ? config.renderThreadLine(comment, ctx)
          : showLine && <span className="yact-line" aria-hidden="true" />}
        {canCollapse && part(config.renderToggle, Toggle)}
      </div>

      <div className="yact-body">
        {isCollapsed ? (
          config.renderCollapsed ? (
            config.renderCollapsed(comment, ctx)
          ) : (
            <Collapsed comment={comment} ctx={ctx} />
          )
        ) : (
          <>
            <div className="yact-head">
              {part(config.renderAvatar, Avatar)}
              {part(config.renderAuthor, Author)}
              {part(config.renderTimestamp, Timestamp)}
              {part(config.renderScore, Score)}
              {config.renderMeta?.(comment, ctx)}
            </div>

            <div className="yact-content">
              {config.renderContent?.(comment, ctx) ?? comment.content}
            </div>

            {config.renderActions && (
              <div className="yact-actions">{config.renderActions(comment, ctx)}</div>
            )}
          </>
        )}
      </div>

      {!isCollapsed && hasChildren && (
        <ul className="yact-children">
          {children.map((child, index) => (
            <CommentItem
              key={child.id}
              comment={child}
              depth={depth + 1}
              isFirst={index === 0}
              isLast={index === children.length - 1}
              collapsed={collapsed}
              onToggle={onToggle}
            />
          ))}
        </ul>
      )}
    </li>
  );
}
