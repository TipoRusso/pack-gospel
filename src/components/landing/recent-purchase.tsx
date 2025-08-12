"use client"

import { Check, CheckSquare } from "lucide-react";
import { useEffect, useState } from "react";

const names = [
    "Ana", "João", "Maria", "Pedro", "Sofia", "Carlos", "Mariana", "Lucas",
];

export function RecentPurchase() {
    const [name, setName] = useState("Ana");
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        const interval = setInterval(() => {
            setVisible(false);
            setTimeout(() => {
                const randomName = names[Math.floor(Math.random() * names.length)];
                setName(randomName);
                setVisible(true);
            }, 500);
        }, 5000);

        return () => clearInterval(interval);
    }, []);


    return (
        <div className={`transition-opacity duration-500 ${visible ? 'opacity-100' : 'opacity-0'}`}>
            <div className="inline-flex items-center gap-3 bg-secondary rounded-lg py-3 px-5 -mt-4 ml-4 md:ml-8 shadow-lg border border-border">
                <div className="bg-primary/80 rounded-full p-1.5">
                    <Check className="h-4 w-4 text-primary-foreground" />
                </div>
                <p className="font-bold">{name} acabou de comprar</p>
            </div>
        </div>
    )
}
