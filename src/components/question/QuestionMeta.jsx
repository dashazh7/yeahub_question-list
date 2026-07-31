export default function QuestionMeta({ question }) {
    if (!question) {
        return null;
    }

    return (
        <div className="question-meta">
            <div className="meta-block">
                <h3>Уровень:</h3>
                <div className="meta-block__level">
                    <div className="level-complexity">
                        <p>Сложность:</p>
                        <span>{question.complexity}</span>
                    </div>
                    <div className="level-rate">
                        <p>Рейтинг:</p>
                        <span>{question.rate}</span>
                    </div>
                </div>
            </div>
            <div className="meta-block">
                <h3>Навыки:</h3>
                <div className="meta-block__skills">
                    {question.questionSkills?.map(skill => (
                        <p key={skill.id}>{skill.title}</p>
                    ))}
                </div>
            </div>
            <div className="meta-block">
                <h3>Ключевые слова:</h3>
                <div className="meta-block-keywords">
                    {question.keywords?.map(keyword => (
                        <p key={keyword}>#{keyword}</p>
                    ))}
                </div>
            </div>
            <p className="author">Автор: <span>{question.createdBy.username}</span></p>
        </div>
    )
}