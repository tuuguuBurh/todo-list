import type { ReactNode } from "react";

export const LoadingState = ({
	label = "Ачааллаж байна…",
}: {
	label?: string;
}) => {
	return (
		<div
			className="state-panel state-panel--loading"
			role="status"
			aria-live="polite"
		>
			<span className="spinner" aria-hidden="true" />
			<p>{label}</p>
		</div>
	);
};

export const ErrorState = ({
	message,
	onRetry,
}: {
	message: string;
	onRetry?: () => void;
}) => {
	return (
		<div className="state-panel state-panel--error" role="alert">
			<h3>Алдаа гарлаа</h3>
			<p>{message}</p>
			{onRetry && (
				<button type="button" className="btn btn--primary" onClick={onRetry}>
					Дахин оролдох
				</button>
			)}
		</div>
	);
};

export const EmptyState = ({
	title,
	description,
	action,
}: {
	title: string;
	description: string;
	action?: ReactNode;
}) => {
	return (
		<div className="state-panel state-panel--empty">
			<h3>{title}</h3>
			<p>{description}</p>
			{action}
		</div>
	);
};
