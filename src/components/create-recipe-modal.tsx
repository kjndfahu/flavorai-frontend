import { X } from "lucide-react"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useDispatch } from "react-redux"
import { createRecipe } from "../api/recipes/recipes"
import { AppDispatch } from "../store"
import { fetchRecipes } from "../store/slices/recipesSlice"
import {CreateRecipeFormData, createRecipeSchema} from "../types/schemas/validation-schemas";

interface CreateRecipeModalProps {
    onClose: () => void
    onSuccess?: () => void
}

export const CreateRecipeModal = ({ onClose, onSuccess }: CreateRecipeModalProps) => {
    const dispatch = useDispatch<AppDispatch>()
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<CreateRecipeFormData>({
        resolver: zodResolver(createRecipeSchema),
    })

    const onSubmit = async (data: CreateRecipeFormData) => {
        setError(null)
        setLoading(true)

        try {
            await createRecipe(data)
            await dispatch(fetchRecipes())
            onSuccess?.()
            onClose()
        } catch (err: any) {
            setError(typeof err === "string" ? err : "Ошибка при создании рецепта")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50">
            <div className="relative flex flex-col items-center justify-center px-8 py-10 rounded-2xl bg-white shadow-2xl w-[550px]">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                >
                    <X size={20} />
                </button>

                <h3 className="text-3xl font-bold text-gray-800 mb-8">
                    Создать рецепт
                </h3>

                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5 w-full">
                    <div className="flex flex-col gap-1">
                        <label className="text-gray-600 text-sm" htmlFor="title">
                            Название
                        </label>
                        <input
                            id="title"
                            type="text"
                            {...register("title")}
                            placeholder="Введите название рецепта"
                            className="p-3 rounded-xl border border-gray-200 shadow-sm focus:ring-2 focus:ring-indigo-400 outline-none transition-all"
                        />
                        {errors.title && (
                            <p className="text-sm text-red-500 mt-1">{errors.title.message}</p>
                        )}
                    </div>

                    <div className="flex flex-col gap-1">
                        <label className="text-gray-600 text-sm" htmlFor="ingredients">
                            Ингредиенты
                        </label>
                        <textarea
                            id="ingredients"
                            {...register("ingredients")}
                            placeholder="Введите ингредиенты через запятую"
                            rows={4}
                            className="p-3 rounded-xl border border-gray-200 shadow-sm focus:ring-2 focus:ring-indigo-400 outline-none transition-all resize-none"
                        />
                        {errors.ingredients && (
                            <p className="text-sm text-red-500 mt-1">{errors.ingredients.message}</p>
                        )}
                    </div>

                    <div className="flex flex-col gap-1">
                        <label className="text-gray-600 text-sm" htmlFor="instruction">
                            Инструкция
                        </label>
                        <textarea
                            id="instruction"
                            {...register("instruction")}
                            placeholder="Опишите пошагово, как приготовить"
                            rows={6}
                            className="p-3 rounded-xl border border-gray-200 shadow-sm focus:ring-2 focus:ring-indigo-400 outline-none transition-all resize-none"
                        />
                        {errors.instruction && (
                            <p className="text-sm text-red-500 mt-1">{errors.instruction.message}</p>
                        )}
                    </div>

                    {error && (
                        <p className="text-sm text-red-500 text-center mt-1">{error}</p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className={`mt-4 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold shadow-lg transition-all ${
                            loading ? "opacity-50 cursor-not-allowed" : ""
                        }`}
                    >
                        {loading ? "Создаём..." : "Создать рецепт"}
                    </button>
                </form>
            </div>
        </div>
    )
}