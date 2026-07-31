import QuestionCard from "../questions/QuestionCard";
import EmptyState from "../ui/EmptyState";
import Pagination from "../ui/Pagination";

export default function QuestionsList({ questions, onResetFilters, page, totalPages, onPageChange }) {
    return (
        <div className="container">
            <section className="questions">
                <h1 className="questions__title">Вопросы</h1>

                {questions.length === 0 ? (
                    <EmptyState onResetFilters={onResetFilters} />
                ) : (
                    <>
                        {questions.map((question) => (
                            <QuestionCard key={question.id} question={question} />
                        ))}

                        <Pagination page={page} totalPages={totalPages} onPageChange={onPageChange} />
                    </>
                )}
            </section>
        </div>
    );
}