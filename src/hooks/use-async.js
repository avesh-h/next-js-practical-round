"use client";

import { use, useState, useTransition, useCallback } from "react";

export function useAsync(asyncFn, options = {}) {
  const { immediate = true } = options;
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(immediate ? false : true);
  const [error, setError] = useState(null);

  const execute = useCallback(
    async (...args) => {
      setLoading(true);
      setError(null);
      try {
        const result = await asyncFn(...args);
        setData(result);
        return result;
      } catch (err) {
        setError(err);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [asyncFn],
  );

  if (immediate && !data && !error) {
    execute();
  }

  return { data, loading, error, execute };
}

export function useOptimisticUpdate(initialData) {
  const [data, setData] = useState(initialData);
  const [isPending, startTransition] = useTransition();

  const optimisticUpdate = useCallback((updateFn) => {
    setData((prev) => {
      const optimisticData = updateFn(prev);
      return optimisticData;
    });
  }, []);

  const updateWithTransition = useCallback((updateFn) => {
    startTransition(() => {
      setData((prev) => updateFn(prev));
    });
  }, []);

  return { data, setData: updateWithTransition, optimisticUpdate, isPending };
}
