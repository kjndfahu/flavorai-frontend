import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import {getAllRecipes} from "../../api/recipes/recipes";
import {Recipe} from "../../types/recipes";

interface RecipesState {
    items: Recipe[];
    loading: boolean;
    error: string | null;
}

const initialState: RecipesState = {
    items: [],
    loading: false,
    error: null,
};

export const fetchRecipes = createAsyncThunk<Recipe[]>(
    "recipes/fetchAll",
    async (_, { rejectWithValue }) => {
        try {
            const data = await getAllRecipes();
            return data;
        } catch (err) {
            return rejectWithValue("Не удалось загрузить рецепты");
        }
    }
);

const recipesSlice = createSlice({
    name: "recipes",
    initialState,
    reducers: {
        clearRecipes: (state) => {
            state.items = [];
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchRecipes.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchRecipes.fulfilled, (state, action: PayloadAction<Recipe[]>) => {
                state.loading = false;
                state.items = action.payload;
            })
            .addCase(fetchRecipes.rejected, (state, action) => {
                state.loading = false;
                state.error = (action.payload as string) || "Ошибка";
            });
    },
});

export const { clearRecipes } = recipesSlice.actions;
export default recipesSlice.reducer;
