import { useRef, useCallback, useEffect } from "react";

export function useDebounce<T extends (...args: any[]) => void>(callback: T, delay: number) {
    const timeout = useRef<NodeJS.Timeout | null>(null);

    const debouncedFn = useCallback((...args: Parameters<T>) => {
        if (timeout.current) clearTimeout(timeout.current);
        timeout.current = setTimeout(() => {
            callback(...args);
        }, delay);
    }, [callback, delay]);

    useEffect(() => {
        return () => {
            if (timeout.current) clearTimeout(timeout.current);
        };
    }, []);

    return debouncedFn;
}
