import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { SearchBar } from "./search-bar";
import { Item } from "./item";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../store";
import { useDebounce } from "../hooks/useDebounce";
import {fetchRecipes} from "../store/slices/recipesSlice";

export const MainBlock = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { items: recipes, loading, error } = useSelector((state: RootState) => state.recipes);
    const [filteredRecipes, setFilteredRecipes] = useState(recipes);
    const [searchTerm, setSearchTerm] = useState("");

    const debouncedFilter = useDebounce((term: string) => {
        const filtered = recipes.filter((r) =>
            r.title.toLowerCase().includes(term.toLowerCase())
        );
        setFilteredRecipes(filtered);
    }, 300);

    useEffect(() => {
        dispatch(fetchRecipes());
    }, [dispatch]);

    useEffect(() => {
        debouncedFilter(searchTerm);
    }, [searchTerm, debouncedFilter]);

    return (
        <div className="flex flex-col gap-6 w-[800px] items-center justify-center">
            <h2 className="text-2xl text-black font-bold">Recipe Block</h2>
            <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            <div className="flex flex-col w-full gap-2">
                {loading && <p className="text-gray-500 text-center">Downloading...</p>}
                {error && <p className="text-red-500 text-center">{error}</p>}
                {!loading && !error && filteredRecipes.length === 0 && (
                    <p className="text-gray-400 text-center">No recipes yet</p>
                )}
                {!loading &&
                    !error &&
                    filteredRecipes.map((recipe) => (
                        <Link key={recipe.id} to={`/recipe/${recipe.id}`}>
                            <Item
                                title={recipe.title}
                                ingredients={recipe.ingredients || recipe.instruction}
                                rate={recipe.rating || 0}
                            />
                        </Link>
                    ))}
            </div>
        </div>
    );
};
