import { useNavigate } from "react-router-dom";
import arrowLeft from '../../assets/images/icons/arrow-left-purple.svg';

export default function BackButton() {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate('/');
    }

    return (
        <button className="back-button" onClick={handleClick}>
            <img src={arrowLeft} alt="" />
            <span>Назад</span>
        </button>
    )
}