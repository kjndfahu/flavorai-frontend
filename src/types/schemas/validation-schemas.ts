import { z } from "zod"

export const loginSchema = z.object({
    email: z
        .string()
        .min(1, "Введите email")
        .email("Введите корректный email"),
    password: z
        .string()
        .min(6, "Пароль должен содержать не менее 6 символов"),
})

export type LoginFormData = z.infer<typeof loginSchema>

export const registerSchema = z.object({
    email: z
        .string()
        .min(1, "Введите email")
        .email("Некорректный email"),
    username: z
        .string()
        .min(3, "Имя пользователя минимум 3 символа")
        .max(50, "Имя пользователя максимум 50 символов"),
    password: z
        .string()
        .min(6, "Пароль минимум 6 символов"),
})

export type RegisterFormData = z.infer<typeof registerSchema>

export const createRecipeSchema = z.object({
    title: z
        .string()
        .min(1, "Введите название рецепта")
        .max(200, "Название слишком длинное"),
    ingredients: z
        .string()
        .min(1, "Введите ингредиенты"),
    instruction: z
        .string()
        .min(1, "Введите инструкцию"),
})

export type CreateRecipeFormData = z.infer<typeof createRecipeSchema>