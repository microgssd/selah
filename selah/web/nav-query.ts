import { here as at, takeQuery } from './nav';
export const here = at;
export const query = (k: string) => takeQuery(k);
