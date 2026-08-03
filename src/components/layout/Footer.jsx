import logo from '../../assets/images/logo-light.svg';
import contact1 from '../../assets/images/icons/figma.svg';
import contact2 from '../../assets/images/icons/telegram.svg';
import contact3 from '../../assets/images/icons/youtube.svg';
import contact4 from '../../assets/images/icons/github.svg';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <img src={logo} />
                <h3 className="footer__title">Выбери, каким будет IT завтра, вместе с нами</h3>
                <p className="footer__text">YeaHub — это полностью открытый проект, призванный объединить и улучшить IT-сферу. Наш исходный код доступен для просмотра на GitHub. Дизайн проекта также открыт для ознакомления в Figma.</p>

                <div className="footer__info">
                    <div className='footer__info-docs'>
                        <p>© 2026 YeaHub</p>
                        <p>Документы</p>
                    </div>
                    <div className='footer__info-social'>
                        <p>Ищите нас и в других соцсетях @yeahub_it</p>
                        <img src={contact1} alt="" />
                        <img src={contact2} alt="" />
                        <img src={contact3} alt="" />
                        <img src={contact4} alt="" />
                    </div>
                </div>
            </div>
        </footer>
    )
}