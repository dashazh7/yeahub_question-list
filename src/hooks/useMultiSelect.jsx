import { useEffect, useState } from "react";

export default function useMultiSelect(onChange, resetKey) {
    const [selectedIds, setSelectedIds] = useState([]);

    useEffect(() => {
        setSelectedIds([]);
    }, [resetKey]);

    const handleSelect = (id) => {
        const newValue = selectedIds.includes(id) ? selectedIds.filter(item => item !== id) : [...selectedIds, id];

        setSelectedIds(newValue);

        onChange?.(newValue);
    };

    return [selectedIds, handleSelect];
}