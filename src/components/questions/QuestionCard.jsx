import arrowDown from '../../assets/images/icons/arrow-down.svg';
import QuestionDetails from './QuestionDetails';
import useToggle from '../../hooks/useToggle';
import { useState } from "react";

export default function QuestionCard({ question }) {
    const [isToggled, toggle] = useToggle();

    return (
        <div className={`question-card ${isToggled ? "question-card--open" : ""}`} onClick={toggle}>
            <div className='card-header'>
                <h2 className='card__title'>{question.title}</h2>
                <img className={`card__arrow ${isToggled ? 'card__arrow--open' : ''}`} src={arrowDown} alt="" />
            </div>
            
            {isToggled && (
                <QuestionDetails question={question} />
            )}
        </div>
    );
}