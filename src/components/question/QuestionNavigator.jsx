import { useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getPublicQuestions } from "../../api/questionsApi";
import useLoadData from '../../hooks/useLoadData';
import arrowLeft from '../../assets/images/icons/arrow-left-black.svg';
import arrowRight from '../../assets/images/icons/arrow-right-black.svg';

export default function QuestionNavigator() {
    const { id } = useParams();
    const navigate = useNavigate();
    const loadQuestions = useCallback((signal) => getPublicQuestions(1, 100, signal), []);
    const { data: questions = [], loading, error } = useLoadData(loadQuestions);

    if (loading || error) {
        return null;
    }

    const currentIndex = questions.findIndex((question) => question.id === Number(id));

    const previousQuestion = questions[currentIndex - 1];
    const nextQuestion = questions[currentIndex + 1];

    function goPrevious() {
        if (previousQuestion) {
            navigate(`/questions/${previousQuestion.id}`);
        }
    }

    function goNext() {
        if (nextQuestion) {
            navigate(`/questions/${nextQuestion.id}`);
        }
    }

    return (
        <div className="question-navigator">
            <button onClick={goPrevious} disabled={!previousQuestion}>
                <img src={arrowLeft} alt="" />
                Предыдущий
            </button>
            <button onClick={goNext} disabled={!nextQuestion}>
                Следующий
                <img src={arrowRight} alt="" />
            </button>
        </div>
    );
}