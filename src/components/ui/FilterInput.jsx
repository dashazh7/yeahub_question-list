import search from '../../assets/images/icons/search.svg';

export default function FilterInput({ value, onChange }) {
    return (
        <div className='filter-input__wrapper'>
            <img className='filter-input__icon' src={search} alt="" />
            <input className='filter-input' type="text" value={value} onChange={(event) => onChange(event.target.value)} placeholder="Введите вопрос..."/>
        </div>
    );
}