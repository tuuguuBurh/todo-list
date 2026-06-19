"use client";
import { FilterBar } from "./components/FIlterBar";
import ProtectedRoute from "./components/ProtectedRoute";
import { EmptyState, ErrorState, LoadingState } from "./components/StateViews";
import { TodoForm } from "./components/TodoForm";
import { TodoItem } from "./components/TodoItem";
import { useTodos } from "./hooks/useTodos";

const Home = () => {
	const {
		todos,
		isLoading,
		isError,
		error,
		refetch,
		addTodo,
		isMutating,
		filters,
		setStatusFilter,
		setPriorityFilter,
		setQuery,
		setSortKey,
		toggleSortDirection,
		resetFilters,
		toggleComplete,
		removeTodo,
	} = useTodos();

	return (
		<ProtectedRoute>
			<div className="flex flex-col gap-5">
				<TodoForm onSubmit={addTodo} isSubmitting={isMutating} />
				<FilterBar
					status={filters.status}
					priority={filters.priority}
					query={filters.query}
					sortKey={filters.sortKey}
					sortDirection={filters.sortDirection}
					onStatusChange={setStatusFilter}
					onPriorityChange={setPriorityFilter}
					onQueryChange={setQuery}
					onSortKeyChange={setSortKey}
					onToggleSortDirection={toggleSortDirection}
					onReset={resetFilters}
				/>
				{isLoading ? (
					<LoadingState label="Todo-г ачааллаж байна…" />
				) : isError ? (
					<ErrorState
						message={error ?? "Тодорхойгүй алдаа гарлаа"}
						onRetry={refetch}
					/>
				) : todos.length === 0 ? (
					<EmptyState
						title="Юу ч олдсонгүй"
						description="Шүүлтүүрээ өөрчлөх эсвэл шинэ todo нэмж эхлэх боломжтой."
					/>
				) : (
					<ul className="flex flex-col gap-3">
						{todos.map((todo) => (
							<TodoItem
								key={todo.id}
								todo={todo}
								onToggle={toggleComplete}
								onDelete={removeTodo}
							/>
						))}
					</ul>
				)}
			</div>
		</ProtectedRoute>
	);
};
export default Home;
