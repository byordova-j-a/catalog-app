import type { TProduct } from '~/utils/types';

export type TComponentProps = Omit<TProduct, 'id'>;
