interface ItemProps {
    title: string
    ingredients: string
    rate: number
}

export const Item = ({ title, ingredients, rate }: ItemProps) => {

    return (
        <div className="flex items-center gap-5 p-4 cursor-pointer rounded-lg hover:bg-gray-100 border border-gray-100">
            <div className="flex items-center w-full justify-between">
                <div className="flex flex-col gap-1 max-w-[600px]">
                    <div className="text-xl text-black font-semibold truncate">{title}</div>
                    <p className="text-sm text-gray-500 line-clamp-2">Ингрединты: {ingredients}</p>
                </div>
                Рейтинг: {rate}
            </div>
        </div>
    )
}
