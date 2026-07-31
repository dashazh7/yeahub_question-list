import ParseAnswer from "../../helpers/ParseAnswer";
import useToggle from '../../hooks/useToggle';
import arrowDown from "../../assets/images/icons/arrow-down-answer.svg";
import arrowUp from "../../assets/images/icons/arrow-up-answer.svg";
import { useState, useRef, useEffect } from 'react';

export default function QuestionDetailedAnswer({ question }) {
    const [isToggled, toggle] = useToggle();
    const [showButton, setShowButton] = useState(false);
    const contentRef = useRef(null);

    useEffect(() => {
        if (contentRef.current) {
            setShowButton(contentRef.current.scrollHeight > 668);
        }
    }, [question]);

    if (!question) {
        return null;
    }

    return (
        <div className="question-detailed-answer">
            <h2>Развёрнутый ответ</h2>
            <div ref={contentRef} className={`question-detailed-answer__content ${isToggled ? 'question-detailed-answer__content--open' : ""}`}>
                <div className='question-detailed-answer__parsed'>
                    <ParseAnswer answer={question.longAnswer} />
                </div>
            </div>
            {showButton && (
                <button onClick={toggle}>
                    <span>{isToggled ? 'Свернуть' : 'Развернуть'}</span>
                    <img src={isToggled ? arrowUp : arrowDown} alt="" />
                </button>
            )}
        </div>
    )
}