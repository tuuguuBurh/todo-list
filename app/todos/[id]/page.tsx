"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense } from "react";

import { ApiError } from "@/app/api/todosApi";
import { ErrorBoundary } from "@/app/components/ErrorBoundary";
import { ErrorState, LoadingState } from "@/app/components/StateViews";
import { useTodoDetail } from "@/app/hooks/useTodos";
import { Priority } from "@/app/types/todo";

const PRIORITY_LABEL: Record<Priority, string> = {
	low: "Бага",
	medium: "Дунд",
	high: "Өндөр",
};

const TodoDetailPage = () => {
	const params = useParams<{ id: string }>();
	const id = params?.id;

	if (!id) {
		return <ErrorState message="Todo-ийн ID олдсонгүй." />;
	}

	return (
		<div className="min-h-screen bg-gray-50 p-6">
			<div className="mx-auto max-w-3xl space-y-4">
				<Link
					href="/"
					className="text-sm text-gray-600 hover:text-blue-600 transition"
				>
					← Жагсаалт руу буцах
				</Link>

				<ErrorBoundary
					fallback={(error, reset) => (
						<ErrorState
							message={
								error instanceof ApiError && error.status === 404
									? "Энэ todo олдсонгүй. Устгагдсан байж магадгүй."
									: error.message || "Алдаа гарлаа."
							}
							onRetry={reset}
						/>
					)}
				>
					<Suspense
						fallback={<LoadingState label="Дэлгэрэнгүй ачааллаж байна..." />}
					>
						<TodoDetailContent id={id} />
					</Suspense>
				</ErrorBoundary>
			</div>
		</div>
	);
};
export default TodoDetailPage;

const TodoDetailContent = ({ id }: { id: string }) => {
	const { todo } = useTodoDetail(id);

	return (
		<article className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm space-y-6">
			<header className="flex gap-2 flex-wrap">
				<span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-700">
					{PRIORITY_LABEL[todo.priority]}
				</span>

				<span
					className={[
						"text-xs px-2 py-1 rounded-full",
						todo.completed
							? "bg-green-100 text-green-700"
							: "bg-yellow-100 text-yellow-700",
					].join(" ")}
				>
					{todo.completed ? "Дууссан" : "Хийгдэж буй"}
				</span>
			</header>

			<h1 className="text-xl font-semibold text-gray-900">{todo.title}</h1>

			<p className="text-gray-600 leading-relaxed">
				{todo.description || "Тайлбар байхгүй"}
			</p>

			<div className="text-xs text-gray-400">
				Үүсгэсэн: {new Date(todo.createdAt).toLocaleString("mn-MN")}
			</div>
		</article>
	);
};
