"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import axios from "axios";
import type {
  Character,
  PaginatedResponse,
  CharacterFilters,
  SortOrder,
} from "../lib/types";

interface UseCharactersOptions {
  initialPage?: number;
  pageSize?: number;
  retryAttempts?: number;
  retryDelay?: number;
}

interface UseCharactersReturn {
  characters: Character[];
  isLoading: boolean;
  error: string | null;
  totalPages: number;
  currentPage: number;
  hasMore: boolean;
  filters: CharacterFilters;
  sortOrder: SortOrder;
  setFilters: (filters: Partial<CharacterFilters>) => void;
  setSortOrder: (order: SortOrder) => void;
  loadMore: () => Promise<void>;
  reset: () => void;
  refetch: () => void;
}

export function useCharacters(
  options: UseCharactersOptions = {}
): UseCharactersReturn {
  const {
    initialPage = 1,
    retryAttempts = 3,
    retryDelay = 1000,
  } = options;

  const [characters, setCharacters] = useState<Character[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [filters, setFiltersState] = useState<CharacterFilters>({});
  const [sortOrder, setSortOrderState] = useState<SortOrder>("asc");

  const abortControllerRef = useRef<AbortController | null>(null);

  const fetchWithRetry = useCallback(
    async (url: string, attempt = 1): Promise<PaginatedResponse<Character>> => {
      try {
        const response = await axios.get(url);
        return response.data;
      } catch (err: any) {
        if (attempt < retryAttempts && err.response?.status >= 500) {
          const delay = retryDelay * Math.pow(2, attempt - 1);
          await new Promise((resolve) => setTimeout(resolve, delay));
          return fetchWithRetry(url, attempt + 1);
        }
        throw err;
      }
    },
    [retryAttempts, retryDelay]
  );

  const buildQueryString = useCallback(
    (page: number, filtersObj: CharacterFilters) => {
      const params = new URLSearchParams();
      params.append("page", String(page));
      if (filtersObj.name) params.append("name", filtersObj.name);
      if (filtersObj.status) params.append("status", filtersObj.status);
      if (filtersObj.species) params.append("species", filtersObj.species);
      return `/character?${params.toString()}`;
    },
    []
  );

  const fetchCharacters = useCallback(
    async (page: number, isLoadMore = false) => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      abortControllerRef.current = new AbortController();

      setIsLoading(true);
      setError(null);

      try {
        const queryString = buildQueryString(page, filters);
        const data = await fetchWithRetry(
          `https://rickandmortyapi.com/api${queryString}`
        );

        setTotalPages(data.info.pages);

        const sortedResults = [...data.results].sort((a, b) => {
          const comparison = a.name.localeCompare(b.name);
          return sortOrder === "asc" ? comparison : -comparison;
        });

        if (isLoadMore) {
          setCharacters((prev) => [...prev, ...sortedResults]);
        } else {
          setCharacters(sortedResults);
        }

        setCurrentPage(page);
      } catch (err: any) {
        const errorMsg =
          err.response?.data?.error ||
          err.message ||
          "Failed to fetch characters. Please try again.";
        setError(errorMsg);
        console.error("Fetch error:", err);
      } finally {
        setIsLoading(false);
      }
    },
    [filters, sortOrder, buildQueryString, fetchWithRetry]
  );

  const loadMore = useCallback(async () => {
    if (!isLoading && currentPage < totalPages) {
      await fetchCharacters(currentPage + 1, true);
    }
  }, [fetchCharacters, isLoading, currentPage, totalPages]);

  const setFilters = useCallback((newFilters: Partial<CharacterFilters>) => {
    setFiltersState((prev) => ({
      ...prev,
      ...newFilters,
      page: 1,
    }));
    setCharacters([]);
    setCurrentPage(1);
  }, []);

  const setSortOrder = useCallback((order: SortOrder) => {
    setSortOrderState(order);
  }, []);

  const reset = useCallback(() => {
    setCharacters([]);
    setCurrentPage(initialPage);
    setFiltersState({});
    setSortOrderState("asc");
    setError(null);
  }, [initialPage]);

  const refetch = useCallback(() => {
    fetchCharacters(currentPage, false);
  }, [fetchCharacters, currentPage]);

  useEffect(() => {
    fetchCharacters(1, false);
  }, [filters, sortOrder, fetchCharacters]);

  return {
    characters,
    isLoading,
    error,
    totalPages,
    currentPage,
    hasMore: currentPage < totalPages,
    filters,
    sortOrder,
    setFilters,
    setSortOrder,
    loadMore,
    reset,
    refetch,
  };
}
