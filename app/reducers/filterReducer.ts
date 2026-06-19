import { TodoFilters, TodoSort } from "../types/todo";
import { FilterAction } from "../utils/util";

export type FilterState = {
	filters: TodoFilters;
	sort: TodoSort;
};

export const initialFilterState: FilterState = {
	filters: {
		status: "all",
		priority: "all",
		query: "",
	},
	sort: {
		key: "createdAt",
		direction: "desc",
	},
};

export const filterReducer = (
	state: FilterState,
	action: FilterAction,
): FilterState => {
	switch (action.type) {
		case "SET_STATUS":
			return {
				...state,
				filters: { ...state.filters, status: action.payload },
			};
		case "SET_PRIORITY":
			return {
				...state,
				filters: { ...state.filters, priority: action.payload },
			};
		case "SET_QUERY":
			return { ...state, filters: { ...state.filters, query: action.payload } };
		case "SET_SORT_KEY":
			return { ...state, sort: { ...state.sort, key: action.payload } };
		case "TOGGLE_SORT_DIRECTION":
			return {
				...state,
				sort: {
					...state.sort,
					direction: state.sort.direction === "asc" ? "desc" : "asc",
				},
			};
		case "RESET":
			return initialFilterState;
		default: {
			const _exhaustive: never = action;
			return _exhaustive;
		}
	}
};
