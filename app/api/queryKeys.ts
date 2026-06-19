export const todoKeys = {
	all: ["todos"] as const,
	list: () => [...todoKeys.all, "list"] as const,
	detail: (id: string) => [...todoKeys.all, "detail", id] as const,
};
