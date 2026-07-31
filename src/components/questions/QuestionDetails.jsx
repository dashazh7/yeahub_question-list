import { useNavigate } from "react-router-dom";
import arrowRight from '../../assets/images/icons/arrow-right-purple.svg';
import ParseAnswer from "../../helpers/ParseAnswer";

export default function QuestionDetails({ question }) {
    const navigate = useNavigate();
    
    const handleOpenQuestion = () => {
        navigate(`/questions/${question.id}`);
    }

    return (
        <div className="card__details">
            <div className="card-stats">
                <div className="stats-chip">
                    <p className="stats-chip--title">Рейтинг:</p>
                    <p className="stats-chip--value">{question.rate}</p>
                </div>
                <div className="stats-chip">
                    <p className="stats-chip--title">Сложность:</p>
                    <p className="stats-chip--value">{question.complexity}</p>
                </div>
            </div>
            <div className='card-answer'>
                <ParseAnswer answer={question.shortAnswer} />
            </div>
            <button className="card-navigate" onClick={handleOpenQuestion}>
                <span>Подробнее</span>
                <img src={arrowRight} alt="" />
            </button>
        </div>
    )
}