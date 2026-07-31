import questionDefault from '../../assets/images/question-default.png';

export default function QuestionInfo({ question }) {
    if (!question) {
        return null;
    }

    return (
        <div className='question-info'>
            <img className='question-info__image' src={question.imageSrc || questionDefault} alt={question.title} />
            <div className='question-info__details'>
                <h1>{question.title}</h1>
                <p>{question.description}</p>
            </div>
        </div>
    )
}