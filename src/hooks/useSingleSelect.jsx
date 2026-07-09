import { useEffect, useState } from "react";

export default function useSingleSelect(onChange, resetKey) {
    const [activeId, setActiveId] = useState(null);

    useEffect(() => {
        setActiveId(null);
    }, [resetKey]);

    const handleSelect = (id) => {
        const newValue = activeId === id ? null : id;

        setActiveId(newValue);

        onChange?.(newValue);
    };

    return [activeId, handleSelect];
}