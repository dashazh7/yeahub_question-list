import { useState, useEffect } from "react";
import FilterInput from "../ui/FilterInput";
import SpecializationsFilter from "../filters/SpecializationsFilter";
import SkillsFilter from "../filters/SkillsFilter";
import ComplexityFilter from "../filters/ComplexityFilter";
import RatingsFilter from "../filters/RatingsFilter";
import useDebounce from "../../hooks/useDebounce";

export default function FiltersSidebar({ resetKey, searchValue, onSearchChange, onComplexityChange, onRateChange, onSkillsChange, onSpecializationChange }) {
    const [localSearch, setLocalSearch] = useState(searchValue);

    const debouncedSearch = useDebounce(localSearch, 400);

    useEffect(() => {
        onSearchChange(debouncedSearch);
    }, [debouncedSearch]);

    useEffect(() => {
        setLocalSearch(searchValue);
    }, [searchValue]);

    return (
        <div className="filter-sidebar">
            <FilterInput value={localSearch} onChange={setLocalSearch} />

            <SpecializationsFilter resetKey={resetKey} onChange={onSpecializationChange} />

            <SkillsFilter resetKey={resetKey} onChange={onSkillsChange} />

            <ComplexityFilter resetKey={resetKey} onChange={onComplexityChange} />

            <RatingsFilter resetKey={resetKey} onChange={onRateChange} />
        </div>
    );
}