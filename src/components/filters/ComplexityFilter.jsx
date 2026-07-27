import FilterChip from "../ui/FilterChip";
import useMultiSelect from "../../hooks/useMultiSelect";

const complexityLevels = [
    { id: [1, 2, 3], title: "1–3" },
    { id: [4, 5, 6], title: "4–6" },
    { id: [7, 8], title: "7–8" },
    { id: [9, 10], title: "9–10" },
];

export default function ComplexityFilter({ onChange, resetKey }) {
    const [selectedIds, handleSelect] = useMultiSelect(onChange, resetKey);

    return (
        <div className="complexity-levels">
            <h2>Уровень сложности</h2>

            <div className="levels-chips">
                {complexityLevels.map((level, index) => (
                    <FilterChip key={index} title={level.title} isActive={selectedIds.some(item => JSON.stringify(item) === JSON.stringify(level.id))} onClick={() => handleSelect(level.id)} />
                ))}
            </div>
        </div>
    );
}