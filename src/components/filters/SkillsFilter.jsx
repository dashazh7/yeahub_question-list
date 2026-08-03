import { useCallback } from "react";
import { getSkills } from "../../api/skillsApi";
import FilterChip from "../ui/FilterChip";
import FilterButton from "../ui/FilterButton";
import useToggle from "../../hooks/useToggle";
import useLoadData from "../../hooks/useLoadData";

export default function SkillsFilter({ value = [], onChange }) {
    const loadSkills = useCallback((signal) => getSkills(1, 65, signal), []);
    const { data } = useLoadData(loadSkills);
    const skills = data || [];
    const [isToggled, toggle] = useToggle();

    const visibleSkills = isToggled ? skills : skills.slice(0, 5);

    const handleSelect = (id) => {
        const newValue = value.includes(id) ? value.filter(item => item !== id) : [...value, id];

        onChange(newValue);
    }

    return (
        <div className="skills">
            <h2>Навыки</h2>

            <div className="skills-chips">
                {visibleSkills.map(skill => (
                    <FilterChip key={skill.id} title={skill.title} isActive={value.includes(skill.id)} onClick={() => handleSelect(skill.id)} />
                ))}
            </div>

            {skills.length > 5 && (
                <FilterButton isOpen={isToggled} onClick={toggle} />
            )}
        </div>
    );
}