"use client";
import { type FormEvent, useState } from "react";
import { CreateTodoInput, Priority } from "../types/todo";
import { PRIORITIES, PRIORITY_LABEL } from "../utils/util";

type TodoFormProps = {
	onSubmit: (input: CreateTodoInput) => void;
	isSubmitting: boolean;
};

export const TodoForm = ({ onSubmit, isSubmitting }: TodoFormProps) => {
	const [title, setTitle] = useState("");
	const [description, setDescription] = useState("");
	const [priority, setPriority] = useState<Priority>("medium");

	function handleSubmit(e: FormEvent<HTMLFormElement>) {
		e.preventDefault();
		const trimmedTitle = title.trim();
		if (!trimmedTitle) return;

		onSubmit({
			title: trimmedTitle,
			description: description.trim(),
			completed: false,
			priority,
		});

		setTitle("");
		setDescription("");
		setPriority("medium");
	}

	return (
		<form
			onSubmit={handleSubmit}
			className="w-full  mx-auto rounded-2xl border border-gray-200 bg-white p-4 shadow-sm"
		>
			<div className="flex flex-col sm:flex-row gap-2">
				<input
					type="text"
					value={title}
					onChange={(e) => setTitle(e.target.value)}
					placeholder="Юу хийх вэ?"
					aria-label="Шинэ todo-ийн гарчиг"
					required
					className="flex-1 rounded-xl border border-gray-200 px-4 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
				/>

				<select
					value={priority}
					onChange={(e) => setPriority(e.target.value as Priority)}
					aria-label="Чухал зэрэглэл"
					className="rounded-xl border border-gray-200 px-3 py-2 text-sm bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
				>
					{PRIORITIES.map((p) => (
						<option key={p} value={p}>
							{PRIORITY_LABEL[p]}
						</option>
					))}
				</select>

				<button
					type="submit"
					disabled={isSubmitting || !title.trim()}
					className={[
						"rounded-xl px-4 py-2 text-sm font-medium transition",
						"bg-blue-600 text-white hover:bg-blue-700",
						"disabled:opacity-50 disabled:cursor-not-allowed",
					].join(" ")}
				>
					{isSubmitting ? "Нэмж байна…" : "Нэмэх"}
				</button>
			</div>

			<div className="mt-3">
				<input
					type="text"
					value={description}
					onChange={(e) => setDescription(e.target.value)}
					placeholder="Дэлгэрэнгүй тайлбар (заавал биш)"
					aria-label="Тайлбар"
					className="w-full rounded-xl border border-gray-200 px-4 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
				/>
			</div>
		</form>
	);
};
