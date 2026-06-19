"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "../context/AuthContext";

export default function AppShell({ children }: { children: React.ReactNode }) {
	const { user, loading, logout } = useAuth();
	const router = useRouter();
	const pathname = usePathname();

	const isPublic = pathname === "/login";

	useEffect(() => {
		if (!user && !isPublic) {
			router.replace("/login");
		}
	}, [user, isPublic, router]);

	if (isPublic) return <>{children}</>;

	if (loading) return null;

	function handleLogout() {
		logout();
	}

	return (
		<div className="min-h-screen flex flex-col bg-gray-50">
			<header className="h-14 border-b bg-white flex items-center justify-between px-6">
				<span className="font-bold text-lg">✓ Todo</span>

				<nav className="flex gap-5 text-sm">
					<Link
						href="/"
						className={
							pathname === "/"
								? "font-semibold text-black"
								: "text-gray-500 hover:text-black"
						}
					>
						Home
					</Link>

					<Link
						href="/settings"
						className={
							pathname === "/settings"
								? "font-semibold text-black"
								: "text-gray-500 hover:text-black"
						}
					>
						Settings
					</Link>
				</nav>

				<button
					type="button"
					onClick={handleLogout}
					className="text-sm px-3 py-1 rounded bg-gray-100 hover:bg-gray-200"
				>
					{user?.username ?? "User"} · Logout
				</button>
			</header>

			<main className="p-6 max-w-4xl mx-auto w-full">{children}</main>
		</div>
	);
}
