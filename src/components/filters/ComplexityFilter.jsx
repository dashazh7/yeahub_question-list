import FilterChip from "../ui/FilterChip";

const complexityLevels = [
    { id: [1, 2, 3], title: "1-3" },
    { id: [4, 5, 6], title: "4-6" },
    { id: [7, 8], title: "7-8" },
    { id: [9, 10], title: "9-10" },
];

export default function ComplexityFilter({ value = [], onChange }) {
    const isSelected = (level) => {
        return level.id.every(item => value.includes(item));
    }

    const handleSelect = (level) => {
        let newValue;

        if (isSelected(level)) {
            newValue = value.filter(item => !level.id.includes(item));
        } else {
            newValue = [...value, ...level.id];
        }
        
        onChange([...new Set(newValue)]);
    };

    return (
        <div className="complexity-levels">
            <h2>Уровень сложности</h2>

            <div className="levels-chips">
                {complexityLevels.map(level => (
                    <FilterChip key={level.title} title={level.title} isActive={isSelected(level)} onClick={() => handleSelect(level)} />
                ))}
            </div>
        </div>
    );
}