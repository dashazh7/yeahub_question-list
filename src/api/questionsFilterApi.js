import { apiRequest } from "./apiRequest";

export function getFilteredQuestions(filters, page = 1, limit = 10, signal) {
    const params = new URLSearchParams();

    params.append("page", page);
    params.append("limit", limit);

     if (filters.search) {
        params.append("title", filters.search);
    }

    if (filters.complexity.length) {
        const complexity = filters.complexity.flat();
        params.append(
            "complexity",
            complexity.join(",")
        );
    }

    if (filters.rate.length) {
        params.append(
            "rate",
            filters.rate.join(",")
        );
    }

    if (filters.skills.length) {
        params.append(
            "skills",
            filters.skills.join(",")
        );
    }

    if (filters.specializationId) {
        params.append(
            "specializationId",
            filters.specializationId
        );
    }

    return apiRequest(
        `/questions/public-questions?${params.toString()}`,
        {
            signal,
        }
    );
}