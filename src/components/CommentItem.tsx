import type { CSSProperties } from 'react';
import { useCommentTreeConfig } from '@/context/CommentTreeContext';
import { countDescendants, pickByDepth } from '@/utils';
import { ICommentAuthor, ICommentNode } from '@/types/IComments.interface';
import { ICommentSlotContext, TCommentPart, TCommentSlot } from '@/types/ICommentTree.interface';
import { Toggle } from './parts/Toggle';
import { Collapsed } from './parts/Collapsed';
import { Avatar } from './parts/Avatar';
import { Author } from './parts/Author';
import { Timestamp } from './parts/Timestamp';
import { Score } from './parts/Score';

const MIN_RAIL = 24;

interface CommentItemProps {
  comment: ICommentNode;
  depth: number;
  collapsed: ReadonlySet<string | number>;
  onToggle: (id: string | number) => void;
}

export function CommentItem({ comment, depth, collapsed, onToggle }: CommentItemProps) {
  const config = useCommentTreeConfig();
  const children = comment.children ?? [];
  const isCollapsed = collapsed.has(comment.id);
  const hasChildren = children.length > 0;
  const canCollapse = config.collapsible && hasChildren;
  const atDepthLimit = depth >= config.maxDepth;

  const indent = atDepthLimit ? MIN_RAIL : Math.max(config.indent, MIN_RAIL);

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

  const palette = config.threadPalette;
  const colored = palette && palette.length > 0;
  const indentPx = `${indent}px`;

  const itemStyle = {
    '--yact-depth': String(depth),
    '--yact-indent': indentPx,
    '--yact-thread': colored ? pickByDepth(depth, palette) : 'var(--yact-line)',
    '--yact-parent-thread': colored
      ? pickByDepth(Math.max(depth - 1, 0), palette)
      : 'var(--yact-line)',
    '--yact-thread-width': config.renderThreadLine ? '0px' : undefined,
  } as CSSProperties;

  return (
    <li className="yact-item" data-depth={depth} style={itemStyle}>
      <div className="yact-rail">
        {config.renderThreadLine ? (
          config.renderThreadLine(comment, ctx)
        ) : (
          (!isCollapsed && hasChildren) && <span className="yact-line" aria-hidden="true" />
        )}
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
          {children.map((child) => (
            <CommentItem
              key={child.id}
              comment={child}
              depth={depth + 1}
              collapsed={collapsed}
              onToggle={onToggle}
            />
          ))}
        </ul>
      )}
    </li>
  );
}