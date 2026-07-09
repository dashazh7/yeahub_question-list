import logo from '../../assets/images/logo-dark.svg';

export default function Header() {
    return (
        <header className="header">
            <div className="container">
                <div className="header__wrapper">
                    <div className='header__left'>
                        <img src={logo} alt="" />
                        <ul className='header__menu'>
                            <li><a href="#">База вопросов</a></li>
                            <li><a href="#">Тренажер</a></li>
                            <li><a href="#">Материалы</a></li>
                            <li><a href="#">Навыки (hh)</a></li>
                        </ul>
                    </div>
                    <div className='header__right'>
                        <button className='header__btn-login'>Вход</button>
                        <button className='header__btn-register'>Регистрация</button>
                    </div>
                </div>
            </div>
        </header>
    )
}