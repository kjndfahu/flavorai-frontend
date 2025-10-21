import { X } from "lucide-react"
import { ReactNode } from "react"

interface AuthModalProps {
    title: string
    onClose: () => void
    children: ReactNode
}

export const AuthModal = ({ title, onClose, children }: AuthModalProps) => {
    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50">
            <div className="relative flex flex-col items-center justify-center px-8 py-10 rounded-2xl bg-white shadow-2xl w-[400px]">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                >
                    <X size={20} />
                </button>
                <h3 className="text-3xl font-bold text-gray-800 mb-8">{title}</h3>
                {children}
            </div>
        </div>
    )
}
