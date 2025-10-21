export interface RecipeData {
    title: string;
    ingredients: string;
    instruction: string;
}

export interface Recipe {
    id: number;
    title: string;
    ingredients: string;
    instruction: string;
    userId: number;
    user?: {
        username: string;
    };
    rating?: number;
}