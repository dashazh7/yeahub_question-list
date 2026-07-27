import { apiRequest } from "./apiRequest";

export function getPublicQuestions(page = 1, limit = 10, signal) {
    return apiRequest(`/questions/public-questions?page=${page}&limit=${limit}`, 
        {
            signal,
        }
    );
}