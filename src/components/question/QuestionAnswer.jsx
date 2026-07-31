import ParseAnswer from "../../helpers/ParseAnswer";

export default function QuestionAnswer({ question }) {
    if (!question) {
        return null;
    }

    return (
        <div className="question-answer">
            <h2>Краткий ответ</h2>
            <div className='question-answer__parsed'>
                <ParseAnswer answer={question.shortAnswer} />
            </div>
        </div>
    )
}