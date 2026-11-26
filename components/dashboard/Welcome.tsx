import React from 'react'

type Welcome = {
    title: string;
    message?: string
}

const Welcome = ({ title, message }: Welcome) => {
    return (
        <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-950">
                {title}
            </h1>
            {message && 
            <p className="mt-1 text-sm text-slate-500">
                {message}
            </p>}
        </div>
    )
}

export default Welcome