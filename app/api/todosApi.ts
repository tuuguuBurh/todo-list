import { CreateTodoInput, Todo, UpdateTodoInput } from "../types/todo";

const BASE_URL = "http://localhost:3001/todos";
export class ApiError extends Error {
	status: number;
	constructor(message: string, status: number) {
		super(message);
		this.name = "ApiError";
		this.status = status;
	}
}
async function handleResponse<T>(res: Response): Promise<T> {
	if (!res.ok) {
		let message = `Хүсэлт амжилтгүй боллоо (${res.status})`;
		try {
			const body = (await res.json()) as { message?: string };
			if (body?.message) message = body.message;
		} catch {}
		throw new ApiError(message, res.status);
	}

	if (res.status === 204) return undefined as T;
	return (await res.json()) as T;
}

export async function fetchTodos(): Promise<Todo[]> {
	const res = await fetch(`${BASE_URL}`);
	return handleResponse<Todo[]>(res);
}

export async function createTodo(input: CreateTodoInput): Promise<Todo> {
	const res = await fetch(`${BASE_URL}`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({
			...input,
			createdAt: new Date().toISOString(),
		}),
	});
	return handleResponse<Todo>(res);
}

export async function updateTodo(input: UpdateTodoInput): Promise<Todo> {
	const { id, ...rest } = input;
	const res = await fetch(`${BASE_URL}/${id}`, {
		method: "PATCH",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(rest),
	});
	return handleResponse<Todo>(res);
}

export async function deleteTodo(id: string): Promise<void> {
	const res = await fetch(`${BASE_URL}/${id}`, {
		method: "DELETE",
	});
	return handleResponse<void>(res);
}

export async function fetchTodoById(id: string): Promise<Todo> {
	const res = await fetch(`${BASE_URL}/${id}`);
	if (res.status === 404) {
		throw new ApiError("Todo олдсонгүй", 404);
	}
	return handleResponse<Todo>(res);
}
