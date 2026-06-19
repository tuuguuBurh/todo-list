"use client";

import { redirect } from "next/navigation";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({
	children,
}: {
	children: React.ReactNode;
}) {
	const { user } = useAuth();
	if (!user?.username) {
		redirect("/login");
	}

	return children;
}
