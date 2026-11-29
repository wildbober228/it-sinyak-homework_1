import { makeAutoObservable, observableRef } from "mobx";

import { EMPTY_RESULT } from "~/App/constants";
import type {
  RequestError,
  RequestStatus,
  SearchStatus,
  ShowsResult,
} from "~/App/types";

class SearchStore {
  query = "";
  searchedQuery = "";
  genre: string | null = null;
  page = 1;
  status: SearchStatus = "idle";
  error: RequestError | null = null;
  result: ShowsResult = EMPTY_RESULT;
  controller: AbortController | null = null;

  constructor() {
    makeAutoObservable(this, {
      controller: false,
      result: observableRef,
    });
  }

  setQuery(query: string) {
    this.query = query;
  }

  setSearchedQuery(query: string) {
    this.searchedQuery = query;
  }

  setGenre(genre: string | null) {
    this.genre = genre;
  }

  setPage(page: number) {
    this.page = page;
  }

  startRequest(status: RequestStatus, controller: AbortController) {
    this.controller = controller;
    this.status = status;
  }

  setResult(status: SearchStatus, result: ShowsResult) {
    this.status = status;
    this.result = result;
    this.page = result.page;
  }

  setError(status: SearchStatus, error: RequestError) {
    this.status = status;
    this.error = error;
  }

  reset() {
    this.controller = null;
    this.searchedQuery = "";
    this.genre = null;
    this.page = 1;
    this.status = "idle";
    this.error = null;
    this.result = EMPTY_RESULT;
  }
}

export const searchStore: Readonly<SearchStore> = new SearchStore();
