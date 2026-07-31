import { createBrowserRouter } from 'react-router-dom';
import Layout from './components/layout/Layout';
import QuestionsPage from './pages/QuestionsPage';
import DetailQuestion from './pages/DetailQuestion';

export const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            {
                path: '/', 
                element: <QuestionsPage />,
            },
            {
                path: '/questions/:id', 
                element: <DetailQuestion />,
            },
        ]
    },
]);
    