import Link from "next/link";
import { TodoViewModel } from "../hooks/useTodos";

const PRIORITY_LABEL: Record<TodoViewModel["priority"], string> = {
	low: "Бага",
	medium: "Дунд",
	high: "Өндөр",
};

type TodoItemProps = {
	todo: TodoViewModel;
	onToggle: (todo: TodoViewModel) => void;
	onDelete: (id: string) => void;
};

export const TodoItem = ({ todo, onToggle, onDelete }: TodoItemProps) => {
	return (
		<li
			className={[
				"flex items-start gap-3 rounded-2xl border p-4 transition",
				"hover:shadow-md hover:border-gray-300",
				todo.completed ? "bg-gray-50 opacity-70" : "bg-white",
				todo.isOverdueLooking && !todo.completed
					? "border-red-300"
					: "border-gray-200",
			].join(" ")}
		>
			<input
				type="checkbox"
				checked={todo.completed}
				onChange={() => onToggle(todo)}
				aria-label={`"${todo.title}"-г ${
					todo.completed ? "дуусаагүй" : "дууссан"
				} болгох`}
				className="mt-1 h-5 w-5 accent-blue-600 cursor-pointer"
			/>
			<Link
				href={`/todos/${todo.id}`}
				className={[
					"text-base font-medium transition",
					todo.completed
						? "line-through text-gray-400"
						: "text-gray-900 hover:text-blue-600",
				].join(" ")}
			>
				<div className="flex-1">
					{todo.title}

					<div className="flex items-center gap-2 mt-2 flex-wrap">
						<span
							className={[
								"text-xs px-2 py-1 rounded-full font-medium",
								todo.priority === "high"
									? "bg-red-100 text-red-600"
									: todo.priority === "medium"
										? "bg-yellow-100 text-yellow-700"
										: "bg-green-100 text-green-700",
							].join(" ")}
						>
							{PRIORITY_LABEL[todo.priority]}
						</span>

						{todo.isOverdueLooking && !todo.completed && (
							<span className="text-xs px-2 py-1 rounded-full bg-red-100 text-red-600 font-medium">
								⚠ 3+ хоног хүлээгдэж байна
							</span>
						)}
					</div>
				</div>
			</Link>
			<button
				type="button"
				onClick={() => onDelete(todo.id)}
				aria-label={`"${todo.title}"-г устгах`}
				className="text-gray-400 hover:text-red-500 text-lg transition"
			>
				✕
			</button>
		</li>
	);
};
