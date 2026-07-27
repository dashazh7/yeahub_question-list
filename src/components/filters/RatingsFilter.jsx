import FilterChip from "../ui/FilterChip";

const ratingsLevels = [
    { id: "1", title: "1" },
    { id: "2", title: "2" },
    { id: "3", title: "3" },
    { id: "4", title: "4" },
    { id: "5", title: "5" },
];

export default function RatingsFilter({ value = [],onChange }) {
    const handleSelect = (id) => {
        const newValue = value.includes(id) ? value.filter(item => item !== id) : [...value, id];
        
        onChange(newValue);
    }

    return (
        <div className="rating-levels">
            <h2>Рейтинг</h2>

            <div className="levels-chips">
                {ratingsLevels.map(level => (
                    <FilterChip key={level.id} title={level.title} isActive={value.includes(level.id)} onClick={() => handleSelect(level.id)} />
                ))}
            </div>
        </div>
    );
}