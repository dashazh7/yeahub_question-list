import { useEffect, useState } from "react";
import { getSkills } from "../../api/skillsApi";
import FilterChip from "../ui/FilterChip";
import FilterButton from "../ui/FilterButton";
import useToggle from "../../hooks/useToggle";
import useMultiSelect from "../../hooks/useMultiSelect";
import useLoadData from "../../hooks/useLoadData";

export default function SkillsFilter({ onChange, resetKey }) {
    const { data: skills = [], loading, error } = useLoadData(getSkills, 1, 65);
    const [isToggled, toggle] = useToggle();
    const [selectedIds, handleSelect] = useMultiSelect(onChange, resetKey);

    const visibleSkills = isToggled ? skills : skills.slice(0, 5);

    return (
        <div className="skills">
            <h2>Навыки</h2>

            <div className="skills-chips">
                {visibleSkills.map(skill => (
                    <FilterChip key={skill.id} title={skill.title} isActive={selectedIds.includes(skill.id)} onClick={() => handleSelect(skill.id)} />
                ))}
            </div>

            {skills.length > 5 && (
                <FilterButton isOpen={isToggled} onClick={toggle} />
            )}
        </div>
    );
}