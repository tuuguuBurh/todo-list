import { Priority, SortKey, TodoFilterStatus } from "../types/todo";
import { PRIORITY_OPTIONS, SORT_OPTIONS, STATUS_OPTIONS } from "../utils/util";

type FilterBarProps = {
	status: TodoFilterStatus;
	priority: Priority | "all";
	query: string;
	sortKey: SortKey;
	sortDirection: "asc" | "desc";
	onStatusChange: (status: TodoFilterStatus) => void;
	onPriorityChange: (priority: Priority | "all") => void;
	onQueryChange: (query: string) => void;
	onSortKeyChange: (key: SortKey) => void;
	onToggleSortDirection: () => void;
	onReset: () => void;
};

export function FilterBar({
	status,
	priority,
	query,
	sortKey,
	sortDirection,
	onStatusChange,
	onPriorityChange,
	onQueryChange,
	onSortKeyChange,
	onToggleSortDirection,
	onReset,
}: FilterBarProps) {
	return (
		<div className="w-full rounded-2xl border border-gray-200 bg-white p-4 shadow-sm space-y-4">
			<div className="flex flex-col md:flex-row gap-2 md:items-center md:justify-between">
				<input
					type="search"
					value={query}
					onChange={(e) => onQueryChange(e.target.value)}
					placeholder="Гарчигаар хайх…"
					aria-label="Todo хайх"
					className="w-full md:max-w-md rounded-xl border border-gray-200 px-4 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
				/>

				<button
					type="button"
					onClick={onReset}
					className="rounded-xl px-3 py-2 text-sm font-medium border border-gray-200 text-gray-600 hover:bg-gray-50 transition"
				>
					Шүүлтүүр цэвэрлэх
				</button>
			</div>

			<div className="flex flex-wrap gap-2">
				{STATUS_OPTIONS.map((opt) => {
					const active = status === opt.value;
					return (
						<button
							key={opt.value}
							type="button"
							onClick={() => onStatusChange(opt.value)}
							aria-pressed={active}
							className={[
								"px-3 py-1.5 rounded-full text-sm font-medium transition border",
								active
									? "bg-blue-600 text-white border-blue-600"
									: "bg-white text-gray-600 border-gray-200 hover:bg-gray-50",
							].join(" ")}
						>
							{opt.label}
						</button>
					);
				})}
			</div>

			<div className="flex flex-col md:flex-row gap-2 md:items-center">
				<select
					value={priority}
					onChange={(e) => onPriorityChange(e.target.value as Priority | "all")}
					className="w-full md:w-48 rounded-xl border border-gray-200 px-3 py-2 text-sm bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
				>
					{PRIORITY_OPTIONS.map((opt) => (
						<option key={opt.value} value={opt.value}>
							{opt.label}
						</option>
					))}
				</select>

				<div className="flex gap-2 items-center">
					<select
						value={sortKey}
						onChange={(e) => onSortKeyChange(e.target.value as SortKey)}
						className="w-full md:w-52 rounded-xl border border-gray-200 px-3 py-2 text-sm bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
					>
						{SORT_OPTIONS.map((opt) => (
							<option key={opt.value} value={opt.value}>
								{opt.label}
							</option>
						))}
					</select>

					<button
						type="button"
						onClick={onToggleSortDirection}
						className="rounded-xl border border-gray-200 px-3 py-2 text-sm hover:bg-gray-50 transition"
						title="Sort direction"
					>
						{sortDirection === "asc" ? "↑ Өсөх" : "↓ Буурах"}
					</button>
				</div>
			</div>
		</div>
	);
}
