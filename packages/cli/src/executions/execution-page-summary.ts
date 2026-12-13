type ExecutionPageRow = { status: string };

export function summarizeExecutionPage(rows: readonly ExecutionPageRow[]) {
	const counts = new Map<string, number>();
	for (const { status } of rows) {
		counts.set(status, (counts.get(status) ?? 0) + 1);
	}

	return { total: rows.length, byStatus: Object.fromEntries(counts) };
}
