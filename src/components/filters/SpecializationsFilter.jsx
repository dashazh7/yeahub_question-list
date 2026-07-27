import { useEffect, useState } from "react";
import { getSpecializations } from "../../api/specializationsApi";
import FilterChip from "../ui/FilterChip";
import FilterButton from "../ui/FilterButton";
import useToggle from "../../hooks/useToggle";
import useSingleSelect from "../../hooks/useSingleSelect";
import useLoadData from "../../hooks/useLoadData";

export default function SpecializationsFilter({ onChange, resetKey }) {
    const { data: specializations = [], loading, error } = useLoadData(getSpecializations, 1, 27);
    const [isToggled, toggle] = useToggle();
    const [activeId, handleSelect] = useSingleSelect(onChange, resetKey);

    const visibleSpecializations = isToggled ? specializations : specializations.slice(0, 5);

    return (
        <div className="specializations">
            <h2>Специализация</h2>

            <div className="specializations-chips">
                {visibleSpecializations.map(item => (
                    <FilterChip key={item.id} title={item.title} isActive={activeId === item.id} onClick={() => handleSelect(item.id)} />
                ))}
            </div>

            {specializations.length > 5 && (
                <FilterButton isOpen={isToggled} onClick={toggle} />
            )}
        </div>
    );
}