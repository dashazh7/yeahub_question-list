export default function FilterChip({ title, isActive, onClick }) {
    return (
        <button className={`filter-chip ${isActive ? 'filter-chip--active' : ''}`} onClick={onClick}>
            {title}
        </button>
    )
}