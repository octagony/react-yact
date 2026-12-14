import {
  YACT_DENSITY_COMPACT,
  YACT_DENSITY_COZY,
  YACT_DENSITY_ROOMY,
  YACT_THEME_DARK,
  YACT_THEME_LIGHT,
} from '@/utils/constants';
import { ReactNode } from 'react';
import { ICommentAuthor, ICommentNode } from '@/types/IComments.interface';

export type TCommentTreeTheme = typeof YACT_THEME_LIGHT | typeof YACT_THEME_DARK;
export type TCommentTreeDensity =
  typeof YACT_DENSITY_COMPACT | typeof YACT_DENSITY_COZY | typeof YACT_DENSITY_ROOMY;

export interface ICommentTreeConfig extends ICommentTreeSlots {
  theme: TCommentTreeTheme;
  density: TCommentTreeDensity;
  accent: string;
  indent: number;
  maxDepth: number;
  fontSize: number;
  collapsible: boolean;
  autoCollapseDepth: number;
  fontFamily: string;
  threadPalette?: readonly string[];
  formatTime: (date: Date) => string;
  gap: number;
  toggleGap: number;
  labels: {
    op: string;
    edited: string;
    empty: string;
    collapse: string;
    expand: string;
    hiddenReplies: (count: number) => string;
  };
}

export type ICommentTreeOverrides = Partial<ICommentTreeConfig>;

export interface ICommentTreeProviderProps extends ICommentTreeOverrides {
  children: ReactNode;
}

export interface ICommentTreeProps extends ICommentTreeOverrides {
  comments: readonly ICommentNode[];
  className?: string;
  collapsedIds?: readonly (string | number)[];
  defaultCollapsedIds?: readonly (string | number)[];
  onCollapsedChange?: (ids: (string | number)[]) => void;
}

export interface ICommentSlotContext {
  author: ICommentAuthor;
  depth: number;
  isCollapsed: boolean;
  hasChildren: boolean;
  hiddenCount: number;
  atDepthLimit: boolean;
  config: ICommentTreeConfig;
  toggle: () => void;
}

export type TCommentSlot = (comment: ICommentNode, ctx: ICommentSlotContext) => ReactNode;

export interface ICommentPartProps {
  comment: ICommentNode;
  ctx: ICommentSlotContext;
}

export type TCommentPart = (props: ICommentPartProps) => ReactNode;

export interface ICommentTreeSlots {
  renderThreadLine?: TCommentSlot;
  renderToggle?: TCommentSlot;
  renderAvatar?: TCommentSlot;
  renderAuthor?: TCommentSlot;
  renderTimestamp?: TCommentSlot;
  renderScore?: TCommentSlot;
  renderMeta?: TCommentSlot;
  renderContent?: TCommentSlot;
  renderActions?: TCommentSlot;
  renderCollapsed?: TCommentSlot;
  renderEmpty?: () => ReactNode;
}
