import { createBrowserRouter } from 'react-router';
import { RootLayout } from './layouts/RootLayout';
import { ItemsPage } from './pages/ItemsPage';
import { DetailPage } from './pages/DetailPage';
//import { CollectionPage } from './pages/CollectionPage';
//import { ExtendedPage } from './pages/ExtendedPage';
//import { AboutPage } from './pages/AboutPage';

export const router = createBrowserRouter([
    {
        path: '/',
        element: <RootLayout />,
        children: [
            { index: true, element: <ItemsPage /> },
            { path: 'meal/:id', element: <DetailPage /> },
            //{ path: 'collection', element: <CollectionPage /> },
            //{ path: 'random', element: <ExtendedPage /> },
            //{ path: 'about', element: <AboutPage /> },
        ],
    },
]);