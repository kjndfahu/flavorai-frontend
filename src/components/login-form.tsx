import { useState } from "react"
import { useDispatch } from "react-redux"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { AppDispatch } from "../store"
import { loginUser } from "../api/auth/auth"
import { loginSuccess } from "../store/slices/authSlice"
import {LoginFormData, loginSchema} from "../types/schemas/validation-schemas";

interface LoginFormProps {
    onSuccess?: () => void
    onSwitch?: () => void
}

export const LoginForm = ({ onSuccess, onSwitch }: LoginFormProps) => {
    const dispatch = useDispatch<AppDispatch>()
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
    })

    const onSubmit = async (data: LoginFormData) => {
        setError(null)
        setLoading(true)

        try {
            const response = await loginUser(data)
            if (response?.user) {
                dispatch(loginSuccess(response.user))
                onSuccess?.()
            } else {
                setError("Неверный email или пароль")
            }
        } catch {
            setError("Ошибка при авторизации")
        } finally {
            setLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5 w-full" autoComplete="off">
            <div className="flex flex-col gap-1">
                <label className="text-gray-600 text-sm" htmlFor="email">
                    Email
                </label>
                <input
                    id="email"
                    type="email"
                    {...register("email")}
                    placeholder="Enter your email address"
                    className="p-3 rounded-xl border border-gray-200 shadow-sm focus:ring-2 focus:ring-indigo-400 outline-none transition-all"
                />
                {errors.email && (
                    <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>
                )}
            </div>

            <div className="flex flex-col gap-1">
                <label className="text-gray-600 text-sm" htmlFor="password">
                    Password
                </label>
                <input
                    id="password"
                    type="password"
                    {...register("password")}
                    placeholder="Enter your password"
                    className="p-3 rounded-xl border border-gray-200 shadow-sm focus:ring-2 focus:ring-indigo-400 outline-none transition-all"
                />
                {errors.password && (
                    <p className="text-sm text-red-500 mt-1">{errors.password.message}</p>
                )}
            </div>

            {error && <p className="text-sm text-red-500 text-center mt-1">{error}</p>}

            <button
                type="submit"
                disabled={loading}
                className={`mt-4 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold shadow-lg transition-all ${
                    loading ? "opacity-50 cursor-not-allowed" : ""
                }`}
            >
                {loading ? "Loading..." : "Sign in"}
            </button>

            <p className="text-sm text-gray-500 mt-5 text-center">
                Don't have an account?{" "}
                <button
                    type="button"
                    onClick={onSwitch}
                    className="text-blue-600 hover:underline"
                >
                    Sign up
                </button>
            </p>
        </form>
    )
}