import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { registerUser } from "../api/auth/auth"
import {RegisterFormData, registerSchema} from "../types/schemas/validation-schemas";

interface RegisterFormProps {
    onSuccess?: () => void
    onSwitch?: () => void
}

export const RegisterForm = ({ onSuccess, onSwitch }: RegisterFormProps) => {
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<RegisterFormData>({
        resolver: zodResolver(registerSchema),
    })

    const onSubmit = async (data: RegisterFormData) => {
        setError(null)
        setLoading(true)

        try {
            const response = await registerUser(data)
            console.log("Регистрация успешна:", response)
            onSuccess?.()
        } catch (err: any) {
            setError(err)
        } finally {
            setLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5 w-full">
            <div className="flex flex-col gap-1">
                <label className="text-gray-600 text-sm" htmlFor="email">
                    Email
                </label>
                <input
                    id="email"
                    type="email"
                    {...register("email")}
                    placeholder="Введите ваш email"
                    className="p-3 rounded-xl border border-gray-200 shadow-sm focus:ring-2 focus:ring-indigo-400 outline-none transition-all"
                />
                {errors.email && (
                    <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>
                )}
            </div>

            <div className="flex flex-col gap-1">
                <label className="text-gray-600 text-sm" htmlFor="username">
                    Имя пользователя
                </label>
                <input
                    id="username"
                    type="text"
                    {...register("username")}
                    placeholder="Придумайте логин"
                    className="p-3 rounded-xl border border-gray-200 shadow-sm focus:ring-2 focus:ring-indigo-400 outline-none transition-all"
                />
                {errors.username && (
                    <p className="text-sm text-red-500 mt-1">{errors.username.message}</p>
                )}
            </div>

            <div className="flex flex-col gap-1">
                <label className="text-gray-600 text-sm" htmlFor="password">
                    Пароль
                </label>
                <input
                    id="password"
                    type="password"
                    {...register("password")}
                    placeholder="Введите пароль"
                    className="p-3 rounded-xl border border-gray-200 shadow-sm focus:ring-2 focus:ring-indigo-400 outline-none transition-all"
                />
                {errors.password && (
                    <p className="text-sm text-red-500 mt-1">{errors.password.message}</p>
                )}
            </div>

            {error && <p className="text-red-500 text-sm text-center">{error}</p>}

            <button
                type="submit"
                disabled={loading}
                className={`mt-4 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold shadow-lg transition-all ${
                    loading ? "opacity-50 cursor-not-allowed" : ""
                }`}
            >
                {loading ? "Создаём аккаунт..." : "Зарегистрироваться"}
            </button>

            <p className="text-sm text-gray-500 mt-5 text-center">
                Уже есть аккаунт?{" "}
                <button
                    type="button"
                    onClick={onSwitch}
                    className="text-blue-600 hover:underline"
                >
                    Войти
                </button>
            </p>
        </form>
    )
}