import { useRef, useState, useEffect } from "react";
import {
  FormateFormQuestionInstance,
  FormateFormValues,
} from "../formate";

function arraysEqual(a: unknown[], b: unknown[]): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

function isPromiseLike<T>(value: unknown): value is PromiseLike<T> {
  return (
    value !== null &&
    typeof value === "object" &&
    typeof (value as PromiseLike<T>).then === "function"
  );
}

interface VisibilityCacheEntry {
  skipped: boolean;
  depValues: unknown[];
}

export function useQuestionVisibility(
  questions: FormateFormQuestionInstance[],
  values: FormateFormValues
): {
  visibleQuestions: FormateFormQuestionInstance[];
  loadingQuestionIds: Set<string>;
} {
  const cacheRef = useRef<Record<string, VisibilityCacheEntry>>({});
  const [loadingIds, setLoadingIds] = useState<Set<string>>(new Set());
  const [, setVersion] = useState(0);

  useEffect(() => {
    let syncUpdated = false;
    const newAsyncIds = new Set<string>();

    for (const q of questions) {
      if (!q.skip) continue;

      const currentDepValues = q.skip.deps.map((depId) => values[depId]);
      const cached = cacheRef.current[q.id];

      const depsChanged =
        !cached || !arraysEqual(cached.depValues, currentDepValues);
      if (!depsChanged) continue;

      const result = q.skip.fn(values);

      if (isPromiseLike(result)) {
        newAsyncIds.add(q.id);
        result.then((skipped) => {
          cacheRef.current[q.id] = {
            skipped,
            depValues: currentDepValues,
          };
          setLoadingIds((prev) => {
            const next = new Set(prev);
            next.delete(q.id);
            return next;
          });
          setVersion((v) => v + 1);
        });
      } else {
        cacheRef.current[q.id] = {
          skipped: result,
          depValues: currentDepValues,
        };
        syncUpdated = true;
      }
    }

    if (syncUpdated) {
      setVersion((v) => v + 1);
    }

    if (newAsyncIds.size > 0) {
      setLoadingIds((prev) => new Set([...prev, ...newAsyncIds]));
    }
  }, [questions, values]);

  const visibleQuestions = questions.filter((q) => {
    if (!q.skip) return true;
    const cached = cacheRef.current[q.id];
    return cached ? !cached.skipped : true;
  });

  return { visibleQuestions, loadingQuestionIds: loadingIds };
}
