import { apiRequest } from "./apiRequest";

export function getSpecializations(page = 1, limit = 27, signal) {
    return apiRequest(`/specializations?page=${page}&limit=${limit}`, {
        signal,
    });
}