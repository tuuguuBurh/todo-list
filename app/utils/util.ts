import { Priority, SortKey, TodoFilterStatus } from "../types/todo";

export const STATUS_OPTIONS: { value: TodoFilterStatus; label: string }[] = [
	{ value: "all", label: "Бүгд" },
	{ value: "active", label: "Хийгдэж буй" },
	{ value: "completed", label: "Дууссан" },
];

export const PRIORITY_OPTIONS: { value: Priority | "all"; label: string }[] = [
	{ value: "all", label: "Бүх зэрэглэл" },
	{ value: "low", label: "Бага" },
	{ value: "medium", label: "Дунд" },
	{ value: "high", label: "Өндөр" },
];

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
	{ value: "createdAt", label: "Үүсгэсэн огноо" },
	{ value: "title", label: "Гарчиг" },
	{ value: "priority", label: "Чухал зэрэглэл" },
];

export const PRIORITIES: Priority[] = ["low", "medium", "high"];
export const PRIORITY_LABEL: Record<Priority, string> = {
	low: "Бага",
	medium: "Дунд",
	high: "Өндөр",
};

export const PRIORITY_WEIGHT: Record<Priority, number> = {
	low: 0,
	medium: 1,
	high: 2,
};

export type FilterAction =
	| { type: "SET_STATUS"; payload: TodoFilterStatus }
	| { type: "SET_PRIORITY"; payload: Priority | "all" }
	| { type: "SET_QUERY"; payload: string }
	| { type: "SET_SORT_KEY"; payload: SortKey }
	| { type: "TOGGLE_SORT_DIRECTION" }
	| { type: "RESET" };
