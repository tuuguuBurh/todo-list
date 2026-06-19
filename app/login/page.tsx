"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "../context/AuthContext";

const LoginPage = () => {
	const [name, setName] = useState("");

	const { login, user } = useAuth();

	const router = useRouter();

	useEffect(() => {
		if (user) {
			router.replace("/");
		}
	}, [user, router]);

	const handleLogin = () => {
		if (!name.trim()) return;

		login(name);

		router.replace("/");
	};

	return (
		<div className="w-full h-screen flex flex-col justify-center items-center">
			<div className="border border-gray-300 rounded-xl p-7 w-[320px]">
				<div className="flex flex-col gap-3">
					<p className="text-lg font-semibold">Нэвтрэх</p>

					<Input
						placeholder="Enter your name"
						onChange={(e) => setName(e.target.value)}
					/>

					<Button onClick={handleLogin} className="bg-black text-white w-full">
						Нэвтрэх
					</Button>
				</div>
			</div>
		</div>
	);
};

export default LoginPage;
