export default function Dashboard() {
  return (
    <div className="mx-auto max-w-5xl w-full px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
      <p className="text-foreground/70 mt-2">Your usage stats, research history, badges, and saved visualizations will appear here. Ask to flesh this out when ready.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="border rounded-lg p-4">Coming soon: Research History</div>
        <div className="border rounded-lg p-4">Coming soon: Saved Visualizations</div>
      </div>
    </div>
  );
}
