import { useCallback } from "react";
import { getSpecializations } from "../../api/specializationsApi";
import FilterChip from "../ui/FilterChip";
import FilterButton from "../ui/FilterButton";
import useToggle from "../../hooks/useToggle";
import useLoadData from "../../hooks/useLoadData";

export default function SpecializationsFilter({ value, onChange }) {
    const loadSpecializations = useCallback((signal) => getSpecializations(1, 27, signal), []);
    const { data } = useLoadData(loadSpecializations);
    const specializations = data || [];
    const [isToggled, toggle] = useToggle();

    const visibleSpecializations = isToggled ? specializations : specializations.slice(0, 5);

    const handleSelect = (id) => {
        onChange(value === id ? null : id);
    }

    return (
        <div className="specializations">
            <h2>Специализация</h2>

            <div className="specializations-chips">
                {visibleSpecializations.map(item => (
                    <FilterChip key={item.id} title={item.title} isActive={value === item.id} onClick={() => handleSelect(item.id)} />
                ))}
            </div>

            {specializations.length > 5 && (
                <FilterButton isOpen={isToggled} onClick={toggle} />
            )}
        </div>
    );
}