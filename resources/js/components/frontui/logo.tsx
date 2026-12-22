import { Sparkles } from "lucide-react";
import React from "react";

const Logo = () => {
    return (
        <div className="flex items-center gap-2">
            <span className="flex size-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
                <Sparkles className="size-5" />
            </span>
            <span className="text-xl font-bold tracking-tight">
                insta
                <span className="text-blue-600">Solve</span>
            </span>
        </div>
    );
};

export default Logo;
