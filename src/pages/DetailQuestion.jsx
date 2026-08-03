import { useCallback } from "react";
import QuestionInfo from '../components/question/QuestionInfo';
import QuestionNavigator from '../components/question/QuestionNavigator';
import QuestionAnswer from '../components/question/QuestionAnswer';
import QuestionDetailedAnswer from '../components/question/QuestionDetailedAnswer';
import QuestionMeta from '../components/question/QuestionMeta';
import AuthorCard from '../components/question/AuthorCard';
import BackButton from '../components/ui/BackButton';
import { useParams } from 'react-router-dom';
import { getQuestionById } from '../api/getQuestionById';
import useLoadData from '../hooks/useLoadData';
 
export default function DetailQuestion() {
    const { id } = useParams();
    const loadQuestion = useCallback((signal) => getQuestionById(id, signal), [id]);
    const {data: question, loading, error} = useLoadData(loadQuestion);

    return (
        <div>
            <div className="container">
                {!loading && !error && (
                    <BackButton />
                )}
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
                        <>
                            <div className='detail-question-content'>
                                <QuestionInfo question={question} />
                                <QuestionNavigator />
                                <QuestionAnswer question={question} />
                                <QuestionDetailedAnswer question={question} />
                            </div>

                            <div className='detail-question-meta'>
                                <QuestionMeta question={question}/>
                                <AuthorCard />
                            </div>
                        </>
                        
                    )}  
                </main>
            </div>
        </div>
    )
}