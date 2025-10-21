import { Search } from "lucide-react";

interface SearchBarProps {
    searchTerm: string;
    setSearchTerm: (value: string) => void;
}

export const SearchBar = ({ searchTerm, setSearchTerm }: SearchBarProps) => {
    return (
        <div className="flex flex-col w-full gap-2">
            <div className="flex items-center justify-between p-4 w-full rounded-2xl shadow-lg border-gray-200 border">
                <input
                    placeholder="Find your recipe..."
                    className="text-md w-full outline-0 ring-0"
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <Search className="w-5 h-5 text-gray-400" />
            </div>
        </div>
    );
};
