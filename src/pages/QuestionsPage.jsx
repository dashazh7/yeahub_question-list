import { useEffect, useState } from "react";
import Header from "../components/layout/Header";
import QuestionsList from "../components/layout/QuestionsList";
import FiltersSidebar from "../components/layout/FiltersSidebar";
import Footer from "../components/layout/Footer";
import { getPublicQuestions } from "../api/questionsApi";
import { getFilteredQuestions } from "../api/questionsFilterApi";

const defaultFilters = {
    search: "",
    specializationId: null,
    skills: [],
    complexity: [],
    rate: [],
};

export default function QuestionsPage() {
    const [questions, setQuestions] = useState([]);
    const [filters, setFilters] = useState(defaultFilters);
    const [resetKey, setResetKey] = useState(0);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const limit = 10;

    useEffect(() => {
        const loadQuestions = async () => {
            const hasFilters = filters.search || filters.specializationId || filters.skills.length > 0 || filters.complexity.length > 0 || filters.rate.length > 0;

            const res = hasFilters ? await getFilteredQuestions(filters, page, limit) : await getPublicQuestions(page, limit);

            setQuestions(res.data || []);

            if (res.totalPages !== undefined) {
                setTotalPages(res.totalPages);
            } else if (res.total !== undefined) {
                setTotalPages(Math.ceil(res.total / limit));
            } else {
                setTotalPages(1);
            }
        };

        loadQuestions();
    }, [filters, page]);

    const handleResetFilters = () => {
        setFilters(defaultFilters);
        setPage(1);
        setResetKey((prev) => prev + 1);
    };

    return (
        <div>
            <Header />

            <div className="container">
                <main className="main">
                    <QuestionsList questions={questions} onResetFilters={handleResetFilters} page={page} totalPages={totalPages} onPageChange={setPage} />

                    <FiltersSidebar resetKey={resetKey} searchValue={filters.search}
                        onSearchChange={(value) => {
                            setFilters((prev) => ({
                                ...prev,
                                search: value,
                            }));
                            setPage(1);
                        }}
                        onSpecializationChange={(value) => {
                            setFilters((prev) => ({
                                ...prev,
                                specializationId: value,
                            }));
                            setPage(1);
                        }}
                        onSkillsChange={(value) => {
                            setFilters((prev) => ({
                                ...prev,
                                skills: value,
                            }));
                            setPage(1);
                        }}
                        onComplexityChange={(value) => {
                            setFilters((prev) => ({
                                ...prev,
                                complexity: value,
                            }));
                            setPage(1);
                        }}
                        onRateChange={(value) => {
                            setFilters((prev) => ({
                                ...prev,
                                rate: value,
                            }));
                            setPage(1);
                        }}
                    />
                </main>
            </div>

            <Footer />
        </div>
    );
}