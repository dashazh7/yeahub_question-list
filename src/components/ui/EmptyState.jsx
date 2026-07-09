import notFound from '../../assets/images/icons/notFound.svg';

export default function EmptyState({ onResetFilters }) {
    return (
        <div className='empty-state'>
            <img src={notFound} alt="" />
            <div className='empty-state--info'>
                <h3>К сожалению, по запросу ничего не найдено.</h3>
                <p>Попробуйте изменить запрос или воспользуйтесь нашими категориями.</p>
            </div>
            <button onClick={onResetFilters}>Сбросить фильтр</button>
        </div>
    )
}