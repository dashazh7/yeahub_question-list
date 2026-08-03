import { useEffect, useState, useMemo, useCallback } from "react";
import QuestionsList from "../components/layout/QuestionsList";
import FiltersSidebar from "../components/layout/FiltersSidebar";
import { getPublicQuestions } from "../api/questionsApi";
import { getFilteredQuestions } from "../api/questionsFilterApi";
import { useSearchParams } from "react-router-dom";

export default function QuestionsPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [questions, setQuestions] = useState([]);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const limit = 10;

    const filters = useMemo(() => ({
        search: searchParams.get("search") || "",
        specializationId: searchParams.get("specializationId") ? Number(searchParams.get("specializationId")) : null,
        skills: searchParams.get("skills") ? searchParams.get("skills").split(",").map(Number) : [],
        complexity: searchParams.get("complexity") ? searchParams.get("complexity").split(",").map(Number) : [],
        rate: searchParams.get("rate") ? searchParams.get("rate").split(",") : [],
    }), [searchParams]);

    const page = Number(searchParams.get("page")) || 1;

    const updateFilter = useCallback((key, value) => {
        setSearchParams(prev => {
            const params = new URLSearchParams(prev);
            const newValue = Array.isArray(value) ? value.join(",") : value;
            const currentValue = params.get(key) || "";

            if (newValue === currentValue) {
                return prev;
            }

            if (value === null || value === "" || (Array.isArray(value) && value.length === 0)) {
                params.delete(key);
            } else {
                params.set(key, newValue);
            }

            params.delete("page");

            return params;
        });
    }, [setSearchParams]);

    const handlePageChange = (newPage) => {
        setSearchParams(prev => {
            const params = new URLSearchParams(prev);

            if (newPage > 1) {
                params.set("page", String(newPage));
            } else {
                params.delete("page");
            }

            return params;
        });
    };

    const handleResetFilters = () => {
        setSearchParams({});
    };

    useEffect(() => {
        const controller = new AbortController();

        const loadQuestions = async () => {
            try {
                setLoading(true);
                setError(null);

                const hasFilters = filters.search || filters.specializationId || filters.skills.length > 0 || filters.complexity.length > 0 || filters.rate.length > 0;

                const res = hasFilters ? await getFilteredQuestions(filters, page, limit, controller.signal) : await getPublicQuestions(page, limit, controller.signal);

                if (controller.signal.aborted) {
                    return;
                }

                setQuestions(res.data || []);

                if (res.totalPages !== undefined) {
                    setTotalPages(res.totalPages);
                } else if (res.total !== undefined) {
                    setTotalPages(Math.ceil(res.total / limit));
                } else {
                    setTotalPages(1);
                }
            } catch (err) {
                if (err.name === "AbortError") {
                    return;
                }

                console.error("Ошибка загрузки вопросов:", err);

                setError("Не удалось загрузить вопросы. Попробуйте обновить страницу.");

                setQuestions([]);
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        loadQuestions();

        return () => {
            controller.abort();
        };
    }, [filters, page]);

    return (
        <div>
            <div className="container">
                <main className="main">

                    {loading && (
                        <div className="questions questions--loading">
                            <div className="loader"></div>
                            <p className="loading">Загрузка вопросов...</p>
                        </div>
                    )}

                    {error && (
                        <div className="questions">
                            <p className="error">
                                {error}
                            </p>
                        </div>
                    )}

                    {!loading && !error && (
                        <QuestionsList questions={questions} onResetFilters={handleResetFilters} page={page} totalPages={totalPages} onPageChange={handlePageChange} />
                    )}

                    <FiltersSidebar filters={filters} onFilterChange={updateFilter} />
                </main>
            </div>
        </div>
    );
}