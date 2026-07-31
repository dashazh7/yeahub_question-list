import { useEffect, useState } from "react";
import QuestionsList from "../components/layout/QuestionsList";
import FiltersSidebar from "../components/layout/FiltersSidebar";
import { getPublicQuestions } from "../api/questionsApi";
import { getFilteredQuestions } from "../api/questionsFilterApi";
import { useSearchParams } from 'react-router-dom';

const defaultFilters = {
    search: "",
    specializationId: null,
    skills: [],
    complexity: [],
    rate: [],
};

export default function QuestionsPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [questions, setQuestions] = useState([]);
    const [filters, setFilters] = useState(defaultFilters);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [initialized, setInitialized] = useState(false);

    const limit = 10;

    useEffect(() => {
        const newFilters = {
            search: searchParams.get('search') || '',
            specializationId: searchParams.get('specializationId') ? Number(searchParams.get('specializationId')) : null,
            skills: searchParams.get('skills') ? searchParams.get('skills').split(',').map(Number) : [],
            complexity: searchParams.get('complexity') ? searchParams.get('complexity').split(',').map(Number) : [],
            rate: searchParams.get('rate') ? searchParams.get('rate').split(',') : [],
        };

        const pageFromUrl = Number(searchParams.get('page')) || 1;

        setFilters(newFilters);
        setPage(pageFromUrl);

        setInitialized(true);
    }, [searchParams]);    

    useEffect(() => {
        if (!initialized) {
            return;
        }

        const params = {};

        if (filters.search) {
            params.search = filters.search;
        }

        if (filters.specializationId) {
            params.specializationId = filters.specializationId;
        }

        if (filters.skills.length) {
            params.skills = filters.skills.join(",");
        }

        if (filters.complexity.length) {
            params.complexity = filters.complexity.join(",");
        }

        if (filters.rate.length) {
            params.rate = filters.rate.join(",");
        }

        if (page > 1) {
            params.page = page;
        }

        setSearchParams(params);
    }, [filters, page, initialized]);

    useEffect(() => {
        if (!initialized) {
            return;
        }

        const controller = new AbortController();

        const loadQuestions = async () => {
            try {
                setLoading(true);
                setError(null);
                
                const hasFilters = filters.search || filters.specializationId || filters.skills.length > 0 || filters.complexity.length > 0 || filters.rate.length > 0;
                const res = hasFilters ? await getFilteredQuestions(filters, page, limit, controller.signal) : await getPublicQuestions(page, limit, controller.signal);

                if (controller.signal.aborted) return;

                setQuestions(res.data || []);

                if (res.totalPages !== undefined) {
                    setTotalPages(res.totalPages);
                } else if (res.total !== undefined) {
                    setTotalPages(Math.ceil(res.total / limit));
                } else {
                    setTotalPages(1);
                }
            } catch (err) {
                if (err.name === 'AbortError') return;

                console.error('Ошибка загрузки вопросов:', err);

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

    }, [filters, page, initialized]);

    const updateFilter = (key, value) => {
        setFilters(prev => ({
            ...prev,
            [key]: value,
        }));

        setPage(1);
    }

    const handleResetFilters = () => {
        setFilters(defaultFilters);
        setPage(1);
    };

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
                        <QuestionsList questions={questions} onResetFilters={handleResetFilters} page={page} totalPages={totalPages} onPageChange={setPage} />
                    )}

                    <FiltersSidebar filters={filters} onFilterChange={updateFilter} />
                </main>
            </div>
        </div>
    );
}