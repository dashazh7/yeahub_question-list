import { useState, useEffect } from "react";
import FilterInput from "../ui/FilterInput";
import SpecializationsFilter from "../filters/SpecializationsFilter";
import SkillsFilter from "../filters/SkillsFilter";
import ComplexityFilter from "../filters/ComplexityFilter";
import RatingsFilter from "../filters/RatingsFilter";
import useDebounce from "../../hooks/useDebounce";

export default function FiltersSidebar({ filters, onFilterChange }) {
    const [localSearch, setLocalSearch] = useState(filters.search);

    const debouncedSearch = useDebounce(localSearch, 400);

    useEffect(() => {
        setLocalSearch(filters.search);
    }, [filters.search]);

    useEffect(() => {
        if (debouncedSearch === filters.search) {
            return;
        }
        onFilterChange("search", debouncedSearch);
    }, [debouncedSearch, filters.search, onFilterChange]);

    return (
        <div className="filter-sidebar">
            <FilterInput value={localSearch} onChange={setLocalSearch} />

            <SpecializationsFilter value={filters.specializationId} onChange={(value) => onFilterChange("specializationId", value)} />

            <SkillsFilter value={filters.skills} onChange={(value) => onFilterChange("skills", value)} />

            <ComplexityFilter value={filters.complexity} onChange={(value) => onFilterChange("complexity", value)} />

            <RatingsFilter value={filters.rate} onChange={(value) => onFilterChange("rate", value)} />
        </div>
    );
}