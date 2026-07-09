export default function FilterButton({ isOpen, onClick }) {
    return (
        <button className='filter-button' onClick={onClick}>
            {isOpen ? 'Скрыть' : 'Посмотреть все'}
        </button>
    )
}