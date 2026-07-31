import telegramIcon from '../../assets/images/icons/telegram-purple.svg';
import youtubeIcon from '../../assets/images/icons/youtube-purple.svg';
import profileIcon from '../../assets/images/icons/profile-purple.svg';

export default function AuthorCard() {
    return (
        <div className="author-card">
            <div className="author-card__header">
                <p className='author-card__header--avatar'></p>
                <div className="author-card__header--info">
                    <p>Руслан Куянец</p>
                    <span>Python Guru</span>
                </div>
            </div>
            <p className='author-card__description'>Guru - это эксперты YeaHub, которые помогают развивать комьюнити.</p>
            <div className='author-card__links'>
                <img src={telegramIcon} alt="" />
                <img src={youtubeIcon} alt="" />
                <img src={profileIcon} alt="" />
            </div>
        </div>
    )
}