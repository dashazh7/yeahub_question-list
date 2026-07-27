import { useEffect, useState } from "react";

export default function useLoadData(apiFunction, page = 1, limit = 27) {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const controller = new AbortController();

        const loadData = async () => {
            try {
                setLoading(true);
                setError(null);

                const res = await apiFunction(page, limit, controller.signal);

                if (controller.signal.aborted) return;

                setData(res.data || []);
            } catch (err) {
                if (err.name === "AbortError") return;

                console.error("Ошибка загрузки данных:", err);

                setError("Не удалось загрузить данные");
                setData([]);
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

    }, [apiFunction, page, limit]);

    return {
        data,
        loading,
        error,
    };
}