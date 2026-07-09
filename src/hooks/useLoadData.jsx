import { useEffect, useState } from "react";

export default function useLoadData(apiFunction) {
    const [data, setData] = useState([]);

    useEffect(() => {
        apiFunction().then((res) => {
            setData(res.data || []);
        });
    }, [apiFunction]);

    return data;
}