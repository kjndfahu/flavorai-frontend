import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getRecipeById, rateRecipe } from "../api/recipes/recipes";
import {Recipe} from "../types/recipes";

export const RecipeBlock = () => {
    const { id } = useParams<{ id: string }>();
    const [recipe, setRecipe] = useState<Recipe | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [userRating, setUserRating] = useState<number>(0);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        const fetchRecipe = async () => {
            if (!id) return;

            try {
                const data = await getRecipeById(Number(id));
                setRecipe(data);
                setUserRating(data.rating || 0);
            } catch (err: any) {
                setError("Не удалось загрузить рецепт");
            } finally {
                setLoading(false);
            }
        };

        fetchRecipe();
    }, [id]);

    const handleRate = async (rating: number) => {
        if (!recipe) return;
        setSubmitting(true);
        try {
            const updated = await rateRecipe(recipe.id, rating);
            setRecipe(updated);
            setUserRating(updated.rating || 0);
        } catch (err) {
            console.error(err);
            alert("Не удалось поставить рейтинг");
        } finally {
            setSubmitting(false);
        }
    };

    //
    if (loading) return <p className="text-gray-500 text-center">Loading...</p>;
    if (error) return <p className="text-red-500 text-center">{error}</p>;
    if (!recipe) return <p className="text-gray-400 text-center">Рецепт не найден 😔</p>;

    return (
        <div className="flex items-start gap-20">
            <div className="flex flex-col gap-7 max-w-2xl">
                <h2 className="text-3xl text-black font-semibold">{recipe.title}</h2>
                <p className="text-md text-gray-500">Ингредиенты: {recipe.ingredients}</p>
                <p className="text-md text-gray-500 mt-4">Рецепт: {recipe.instruction}</p>
                <p className="text-sm text-gray-400 mt-2">Автор: {recipe.user?.username}</p>

                <div className="flex items-center gap-2 mt-3">
                    <span className="text-sm text-gray-600">Рейтинг:</span>
                    {[1, 2, 3, 4, 5].map((star) => (
                        <button
                            key={star}
                            disabled={submitting}
                            onClick={() => handleRate(star)}
                            className={`text-2xl ${
                                star <= userRating ? "text-yellow-400" : "text-gray-300"
                            }`}
                        >
                            ★
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};
