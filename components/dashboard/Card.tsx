import React from 'react'

type CardProps = {
    title: string;
    number: number;
    desc?: string;
}


const Card = ({ title, number, desc }: CardProps) => {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">{title}</p>
            <p className="mt-4 text-3xl font-bold">{number}</p>
            {desc &&
                <p className="mt-2 text-sm text-slate-500">{desc}</p>}
        </div>
    )
}

export default Card