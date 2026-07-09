import FilterChip from "../ui/FilterChip";
import useMultiSelect from "../../hooks/useMultiSelect";

const ratingsLevels = [
    { id: "1", title: "1" },
    { id: "2", title: "2" },
    { id: "3", title: "3" },
    { id: "4", title: "4" },
    { id: "5", title: "5" },
];

export default function RatingsFilter({ onChange, resetKey }) {
    const [selectedIds, handleSelect] = useMultiSelect(onChange, resetKey);

    return (
        <div className="rating-levels">
            <h2>Рейтинг</h2>

            <div className="levels-chips">
                {ratingsLevels.map(level => (
                    <FilterChip key={level.id} title={level.title} isActive={selectedIds.includes(level.id)} onClick={() => handleSelect(level.id)} />
                ))}
            </div>
        </div>
    );
}