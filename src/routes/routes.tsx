import { lazy, Suspense } from "react";
import { RouteObject } from "react-router-dom";

const Home = lazy(() => import("../pages/home").then(module => ({ default: module.Home })));
const Recipe = lazy(() => import("../pages/recipe").then(module => ({ default: module.Recipe })));

const Loading = () => <div>Loading...</div>;

export const routes: RouteObject[] = [
    {
        path: "/",
        element: (
            <Suspense fallback={<Loading />}>
                <Home />
            </Suspense>
        ),
    },
    {
        path: "/recipe/:id",
        element: (
            <Suspense fallback={<Loading />}>
                <Recipe />
            </Suspense>
        ),
    },
];