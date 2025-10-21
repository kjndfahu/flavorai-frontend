import { FC } from "react";

interface Props {
    onOpenModal: (type: "login" | "register") => void;
}

export const Buttons: FC<Props> = ({ onOpenModal }) => {
    return (
        <div className="flex items-center space-x-4">
            <button
                onClick={() => onOpenModal("login")}
                className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
            >
                Sign In
            </button>
            <button
                onClick={() => onOpenModal("register")}
                className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700"
            >
                Sign Up
            </button>
        </div>
    );
};
