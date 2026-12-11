import { createBrowserRouter } from 'react-router';
import { RootLayout } from './layouts/RootLayout';
import { ContainedLayout } from './layouts/ContainedLayout';
import { ItemsPage } from './pages/ItemsPage';
import { DetailPage } from './pages/DetailPage';
import { CollectionPage } from './pages/CollectionPage';
import { AboutPage } from './pages/AboutPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { RandomPage } from './pages/RandomPage';

export const router = createBrowserRouter([
    {
        path: '/',
        element: <RootLayout />,
        children: [
            {
                element: <ContainedLayout />,
                children: [
                    { index: true, element: <ItemsPage /> },
                    { path: 'meal/:id', element: <DetailPage /> },
                    { path: '*', element: <NotFoundPage /> },
                ],
            },
            { path: 'collection', element: <CollectionPage /> },
            { path: 'random', element: <RandomPage /> },
            { path: 'about', element: <AboutPage /> },
        ],
    },
]);
