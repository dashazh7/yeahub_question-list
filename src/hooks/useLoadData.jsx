import { useEffect, useState } from "react";

export default function useLoadData(apiFunction, deps = []) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const controller = new AbortController();
        const loadData = async () => {
            try {
                setLoading(true);
                setError(null);

                const res = await apiFunction(controller.signal);

                if (controller.signal.aborted) {
                    return;
                }

                setData(res.data ?? res);

            } catch (err) {
                if (err.name === "AbortError") {
                    return;
                }

                console.error("Ошибка загрузки данных:", err);

                setError(
                    "Не удалось загрузить данные. Попробуйте обновить страницу."
                );

                setData(null);

            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        loadData();

        return () => {
            controller.abort();
        };

    }, [...deps]);

    return {
        data,
        loading,
        error,
    };
}