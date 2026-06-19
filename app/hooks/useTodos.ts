"use client";
import {
	useMutation,
	useQuery,
	useQueryClient,
	useSuspenseQuery,
} from "@tanstack/react-query";
import { useCallback, useMemo, useReducer } from "react";
import { todoKeys } from "../api/queryKeys";
import {
	createTodo,
	deleteTodo,
	fetchTodoById,
	fetchTodos,
	updateTodo,
} from "../api/todosApi";
import { filterReducer, initialFilterState } from "../reducers/filterReducer";
import {
	CreateTodoInput,
	Priority,
	SortKey,
	Todo,
	TodoFilterStatus,
	UpdateTodoInput,
} from "../types/todo";
import { PRIORITY_WEIGHT } from "../utils/util";

const THREE_DAYS_MS = 3 * 24 * 60 * 60 * 1000;

function getIsOverdueLooking(todo: Todo, now: number): boolean {
	return (
		!todo.completed && now - new Date(todo.createdAt).getTime() > THREE_DAYS_MS
	);
}

export interface TodoViewModel extends Todo {
	isOverdueLooking: boolean;
}

export type TodosResult = {
	todos: TodoViewModel[];
	isLoading: boolean;
	isError: boolean;
	error: string | null;
	refetch: () => void;
	addTodo: (input: CreateTodoInput) => void;
	isMutating: boolean;
	filters: {
		status: TodoFilterStatus;
		priority: Priority | "all";
		query: string;
		sortKey: SortKey;
		sortDirection: "asc" | "desc";
	};
	setStatusFilter: (status: TodoFilterStatus) => void;
	setPriorityFilter: (priority: Priority | "all") => void;
	setQuery: (query: string) => void;
	setSortKey: (key: SortKey) => void;
	toggleSortDirection: () => void;
	resetFilters: () => void;
	toggleComplete: (todo: Todo) => void;
	removeTodo: (id: string) => void;
};

export const useTodos = (): TodosResult => {
	const queryClient = useQueryClient();
	const [state, dispatch] = useReducer(filterReducer, initialFilterState);
	const {
		data = [],
		dataUpdatedAt,
		isLoading,
		isError,
		error,
		refetch,
	} = useQuery({
		queryKey: todoKeys.list(),
		queryFn: fetchTodos,
	});

	const todos = useMemo<TodoViewModel[]>(() => {
		return data.map((todo) => ({
			...todo,
			isOverdueLooking: getIsOverdueLooking(todo, dataUpdatedAt),
		}));
	}, [data, dataUpdatedAt]);

	const filteredAndSorted = useMemo(() => {
		const { status, priority, query } = state.filters;
		const normalizedQuery = query.trim().toLowerCase();

		const filtered = todos.filter((todo) => {
			if (status === "active" && todo.completed) return false;
			if (status === "completed" && !todo.completed) return false;
			if (priority !== "all" && todo.priority !== priority) return false;
			if (
				normalizedQuery &&
				!todo.title.toLowerCase().includes(normalizedQuery)
			) {
				return false;
			}
			return true;
		});

		const sorted = [...filtered].sort((a, b) => {
			const dir = state.sort.direction === "asc" ? 1 : -1;
			switch (state.sort.key) {
				case "title":
					return a.title.localeCompare(b.title) * dir;
				case "priority":
					return (
						(PRIORITY_WEIGHT[a.priority] - PRIORITY_WEIGHT[b.priority]) * dir
					);
				case "createdAt":
				default:
					return (
						(new Date(a.createdAt).getTime() -
							new Date(b.createdAt).getTime()) *
						dir
					);
			}
		});

		return sorted;
	}, [todos, state.filters, state.sort]);

	const invalidateList = useCallback(() => {
		void queryClient.invalidateQueries({ queryKey: todoKeys.list() });
	}, [queryClient]);

	const createMutation = useMutation({
		mutationFn: createTodo,
		onSuccess: invalidateList,
	});

	const updateMutation = useMutation({
		mutationFn: updateTodo,
		onSuccess: (updated) => {
			invalidateList();
			queryClient.setQueryData(todoKeys.detail(updated.id), updated);
		},
	});

	const deleteMutation = useMutation({
		mutationFn: deleteTodo,
		onSuccess: (_data, id) => {
			invalidateList();
			queryClient.removeQueries({ queryKey: todoKeys.detail(id) });
		},
	});

	const addTodo = useCallback(
		(input: CreateTodoInput) => createMutation.mutate(input),
		[createMutation],
	);

	const setStatusFilter = useCallback(
		(status: TodoFilterStatus) =>
			dispatch({ type: "SET_STATUS", payload: status }),
		[],
	);
	const setPriorityFilter = useCallback(
		(priority: Priority | "all") =>
			dispatch({ type: "SET_PRIORITY", payload: priority }),
		[],
	);
	const setQuery = useCallback(
		(query: string) => dispatch({ type: "SET_QUERY", payload: query }),
		[],
	);
	const setSortKey = useCallback(
		(key: SortKey) => dispatch({ type: "SET_SORT_KEY", payload: key }),
		[],
	);
	const toggleSortDirection = useCallback(
		() => dispatch({ type: "TOGGLE_SORT_DIRECTION" }),
		[],
	);
	const resetFilters = useCallback(() => dispatch({ type: "RESET" }), []);

	const toggleComplete = useCallback(
		(todo: Todo) =>
			updateMutation.mutate({ id: todo.id, completed: !todo.completed }),
		[updateMutation],
	);
	const removeTodo = useCallback(
		(id: string) => deleteMutation.mutate(id),
		[deleteMutation],
	);
	return {
		todos: filteredAndSorted,
		isLoading,
		isError,
		error: error instanceof Error ? error.message : null,
		refetch: () => void refetch(),
		addTodo,
		isMutating:
			createMutation.isPending ||
			updateMutation.isPending ||
			deleteMutation.isPending,
		filters: {
			status: state.filters.status,
			priority: state.filters.priority,
			query: state.filters.query,
			sortKey: state.sort.key,
			sortDirection: state.sort.direction,
		},
		setStatusFilter,
		setPriorityFilter,
		setQuery,
		setSortKey,
		toggleSortDirection,
		resetFilters,
		toggleComplete,
		removeTodo,
	};
};

export function useTodoDetail(id: string) {
	const queryClient = useQueryClient();

	const { data: todo } = useSuspenseQuery({
		queryKey: todoKeys.detail(id),
		queryFn: () => fetchTodoById(id),
	});

	const updateMutation = useMutation({
		mutationFn: updateTodo,
		onSuccess: (updated) => {
			queryClient.setQueryData(todoKeys.detail(updated.id), updated);
			void queryClient.invalidateQueries({ queryKey: todoKeys.list() });
		},
	});

	const editTodo = useCallback(
		(input: UpdateTodoInput) => updateMutation.mutate(input),
		[updateMutation],
	);

	return {
		todo,
		editTodo,
		isSaving: updateMutation.isPending,
	};
}
