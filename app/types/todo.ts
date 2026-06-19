export type Priority = "low" | "medium" | "high";

export interface Todo {
	id: string;
	title: string;
	description: string;
	completed: boolean;
	priority: Priority;
	createdAt: string;
}

export type CreateTodoInput = Omit<Todo, "id" | "createdAt">;

export type UpdateTodoInput = Partial<Omit<Todo, "id">> & { id: string };

export type TodoFilterStatus = "all" | "active" | "completed";

export interface TodoFilters {
	status: TodoFilterStatus;
	priority: Priority | "all";
	query: string;
}

export type SortKey = "createdAt" | "title" | "priority";
export type SortDirection = "asc" | "desc";

export interface TodoSort {
	key: SortKey;
	direction: SortDirection;
}
