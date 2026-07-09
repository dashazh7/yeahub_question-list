export default function QuestionDetails({ question }) {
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
            <p className="card-description">{question.description}</p>
        </div>
    )
}