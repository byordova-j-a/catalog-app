export type TProduct = {
  id: number;
  name: string;
  fullPrice: string;
  halfPrice: string;
  image: string;
};

export enum EButtonType {
  FLAT = 'flat',
  OUTLINED = 'outlined'
}
