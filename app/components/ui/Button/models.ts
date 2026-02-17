import type { EButtonType } from '~/utils/types';

export type TComponentProps = {
  type: EButtonType;
  text: string;
  isLoading?: boolean;
};
