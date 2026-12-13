import { ICommentNode } from '@/types/IComments.interface';

export interface ICommentItemProps {
  comment: ICommentNode;
  depth: number;
  isFirst?: boolean;
  isLast?: boolean;
  collapsed: ReadonlySet<string | number>;
  onToggle: (id: string | number) => void;
}
