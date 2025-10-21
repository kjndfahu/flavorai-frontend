import { useRoutes } from "react-router-dom";
import { routes } from "./routes/routes";
import {Header} from "./components/header";

const App = () => {
    const routing = useRoutes(routes);

    return (
        <div className="w-full md:px-20 sm:px-10 px-5 py-10">
            <Header/>
            {routing}
        </div>
    );
};

export default App;
