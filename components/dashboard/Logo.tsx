import Link from "next/link";

const Logo = ({ href }: { href: string }) => {
    return (
        <Link href={href} className="mb-8 flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-blue-600 text-sm font-bold text-white">
                MC
            </div>

            <div>
                <p className="text-lg font-bold tracking-tight text-slate-950">
                    My Customers
                </p>
            </div>
        </Link>
    )
}

export default Logo