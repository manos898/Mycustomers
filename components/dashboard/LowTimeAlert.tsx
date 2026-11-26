import React from 'react'

const LowTimeAlert = () => {
    return (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <p className="text-sm font-semibold text-red-700">
                        Low balance alert: only 0.8h left in Website Support Retainer
                    </p>
                    <p className="mt-1 text-sm text-red-600/80">
                        You&apos;re running low on hours. Get more time to keep your
                        projects moving.
                    </p>
                </div>

                <button className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700">
                    Buy New Package
                </button>
            </div>
        </div>
    )
}

export default LowTimeAlert