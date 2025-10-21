import axios from "axios";
import {Recipe, RecipeData} from "../../types/recipes";
import {api} from "../config";


export const createRecipe = async (data: RecipeData) => {
    try {
        const token = localStorage.getItem("token");

        const res = await api.post("/recipes", data, {
            headers: {
                Authorization: token ? `Bearer ${token}` : "",
            },
        });

        return res.data;
    } catch (error: any) {
        if (axios.isAxiosError(error)) {
            throw error.response?.data?.message || "Ошибка при создании рецепта";
        }
        throw "Ошибка сети";
    }
};

export const getAllRecipes = async (): Promise<Recipe[]> => {
    try {
        const res = await api.get("/recipes");
        return res.data;
    } catch (error: any) {
        console.error(error);
        throw new Error("Ошибка при получении рецептов");
    }
};

export const getRecipeById = async (id: number): Promise<Recipe> => {
    try {
        const res = await api.get(`/recipes/${id}`);
        return res.data;
    } catch (error: any) {
        console.error(error);
        throw new Error("Ошибка при получении рецепта");
    }
};

export const rateRecipe = async (recipeId: number, rating: number): Promise<Recipe> => {
    try {
        const token = localStorage.getItem("token");

        const res = await api.post(
            "/recipes/rate",
            { recipeId, rating },
            {
                headers: {
                    Authorization: token ? `Bearer ${token}` : "",
                },
            }
        );

        return res.data;
    } catch (error: any) {
        console.error(error);
        throw new Error("Ошибка при отправке рейтинга");
    }
};
