import { apiRequest } from "./apiRequest";

export function getSkills(page = 1, limit = 65, signal) {
    return apiRequest(`/skills?page=${page}&limit=${limit}`, {
        signal,
    });
}