import { Component, type ErrorInfo, type ReactNode } from "react";

type ErrorBoundaryProps = {
	children: ReactNode;
	fallback?: (error: Error, reset: () => void) => ReactNode;
};

interface ErrorBoundaryState {
	error: Error | null;
}

export class ErrorBoundary extends Component<
	ErrorBoundaryProps,
	ErrorBoundaryState
> {
	override state: ErrorBoundaryState = { error: null };

	static getDerivedStateFromError(error: Error): ErrorBoundaryState {
		return { error };
	}

	override componentDidCatch(error: Error, info: ErrorInfo): void {
		console.error(
			"ErrorBoundary-д баригдсан алдаа:",
			error,
			info.componentStack,
		);
	}

	reset = (): void => {
		this.setState({ error: null });
	};

	override render(): ReactNode {
		if (this.state.error) {
			if (this.props.fallback) {
				return this.props.fallback(this.state.error, this.reset);
			}
			return (
				<DefaultErrorFallback error={this.state.error} reset={this.reset} />
			);
		}
		return this.props.children;
	}
}

function DefaultErrorFallback({
	error,
	reset,
}: {
	error: Error;
	reset: () => void;
}) {
	return (
		<div className="state-panel state-panel--error">
			<h2>Ямар нэгэн зүйл буруу боллоо</h2>
			<p>{error.message || "Тодорхойгүй алдаа гарлаа."}</p>
			<button type="button" onClick={reset} className="btn btn--primary">
				Дахин оролдох
			</button>
		</div>
	);
}
