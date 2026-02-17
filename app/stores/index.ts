import { defineStore } from 'pinia';
import { setCurrencyFormat } from '~/utils/setCurrencyFormat';

import type { TProduct } from '~/utils/types';

const API = 'https://test-task-api.tapir.ws/products';
const DEFAULT_QUERY_PARAMS = { limit: 12 };

type TNotificationsStore = {
  currentProductList: TProduct[];
  totalPages: number;
  currentPage: number;
  hasFetchCurrentListError: boolean;
  hasFetchTotalPagesError: boolean;
  hasFetchError: boolean;
};

type TResponse = {
  total: number;
  totalPages: number;
  currentPage: number;
  limit: number;
  products: {
    id: number;
    name: string;
    price: number;
    image: string;
  }[];
};

export const useStateStore = defineStore('state', {
  state: (): TNotificationsStore => {
    return {
      currentProductList: [],
      totalPages: 0,
      currentPage: 1,
      hasFetchCurrentListError: false,
      hasFetchTotalPagesError: false,
      hasFetchError: false
    };
  },
  getters: {
    getCurrentProductList: (state) => state.currentProductList,
    getTotalPages: (state) => state.totalPages,
    getFetchCurrentListErrorState: (state) => state.hasFetchCurrentListError,
    getFetchTotalPagesErrorState: (state) => state.hasFetchTotalPagesError,
    getFetchErrorState: (state) => state.hasFetchCurrentListError || state.hasFetchTotalPagesError
  },
  actions: {
    updateFetchCurrentListErrorState(value: boolean) {
      this.hasFetchCurrentListError = value;
    },
    updateFetchTotalPagesErrorState(value: boolean) {
      this.hasFetchTotalPagesError = value;
    },
    async fetchCurrentProductList(page: number) {
      try {
        const data: TResponse = await $fetch(API, { method: 'GET', query: { page, ...DEFAULT_QUERY_PARAMS } });
        this.currentProductList = data.products.map((product) => {
          return {
            ...product,
            fullPrice: setCurrencyFormat(product.price),
            halfPrice: setCurrencyFormat(Math.ceil(product.price / 2))
          };
        });
        this.updateFetchCurrentListErrorState(false);
      } catch {
        this.updateFetchCurrentListErrorState(true);
      }
    },
    async fetchTotalPages() {
      try {
        const data: TResponse = await $fetch(API, { method: 'GET', query: DEFAULT_QUERY_PARAMS });
        this.updateFetchTotalPagesErrorState(false);
        this.totalPages = data.totalPages;
      } catch {
        this.updateFetchTotalPagesErrorState(true);
      }
    }
  }
});
