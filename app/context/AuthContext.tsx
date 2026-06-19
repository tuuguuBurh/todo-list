"use client";

import { createContext, useContext, useState, useSyncExternalStore } from "react";

type User = {
	username: string;
};

type AuthType = {
	user: User | null;
	loading: boolean;
	login: (name: string) => void;
	logout: () => void;
};

const AuthContext = createContext<AuthType | null>(null);

/**
 * ✅ Safe localStorage initializer
 */
function getInitialUser(): User | null {
	if (typeof window === "undefined") return null;

	const savedUser = localStorage.getItem("user");
	if (!savedUser) return null;

	try {
		return JSON.parse(savedUser);
	} catch {
		return null;
	}
}

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
	// ✅ move initialization OUT of useEffect
	const [user, setUser] = useState<User | null>(() => getInitialUser());

	const loading = !useSyncExternalStore(
		() => () => {},
		() => true,
		() => false,
	);

	const login = (name: string) => {
		const data = { username: name };

		setUser(data);
		localStorage.setItem("user", JSON.stringify(data));
	};

	const logout = () => {
		setUser(null);
		localStorage.removeItem("user");
	};

	if (loading) {
		return null;
	}

	return (
		<AuthContext.Provider
			value={{
				user,
				login,
				logout,
				loading,
			}}
		>
			{children}
		</AuthContext.Provider>
	);
};

export const useAuth = () => {
	const ctx = useContext(AuthContext);

	if (!ctx) {
		throw new Error("AuthProvider missing");
	}

	return ctx;
};
