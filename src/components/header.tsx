import { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "../store";
import { AuthModal } from "./auth-modal";
import { LoginForm } from "./login-form";
import { RegisterForm } from "./register-form";
import { CreateRecipeModal } from "./create-recipe-modal";
import { Buttons } from "./ui/buttons";

export const Header = () => {
    const [modalType, setModalType] = useState<"login" | "register" | "create" | null>(null);
    const user = useSelector((state: RootState) => state.auth.user);

    return (
        <header aria-label="Top">
            <div className="flex justify-between items-center">
                <Link to="/">
                    <span className="text-xl font-bold text-gray-900 cursor-pointer">FlavorAI</span>
                </Link>

                <div className="flex items-center space-x-4">
                    {user ? (
                        <button
                            onClick={() => setModalType("create")}
                            className="bg-green-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-green-700"
                        >
                            +
                        </button>
                    ) : (
                        <Buttons onOpenModal={setModalType} />
                    )}
                </div>
            </div>

            {modalType === "login" && (
                <AuthModal title="Sign In" onClose={() => setModalType(null)}>
                    <LoginForm
                        onSuccess={() => setModalType(null)}
                        onSwitch={() => setModalType("register")}
                    />
                </AuthModal>
            )}

            {modalType === "register" && (
                <AuthModal title="Sign Up" onClose={() => setModalType(null)}>
                    <RegisterForm
                        onSuccess={() => setModalType(null)}
                        onSwitch={() => setModalType("login")}
                    />
                </AuthModal>
            )}

            {modalType === "create" && <CreateRecipeModal onClose={() => setModalType(null)} />}
        </header>
    );
};
