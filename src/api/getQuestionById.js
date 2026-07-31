import { apiRequest } from "./apiRequest";

export function getQuestionById(id, signal) {
    return apiRequest(`/questions/public-questions/${id}`, 
        {
            signal,
        }
    );
}