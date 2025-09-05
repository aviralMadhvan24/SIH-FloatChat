export default function Profile() {
  return (
    <div className="mx-auto max-w-3xl w-full px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl font-semibold tracking-tight">Profile</h1>
      <p className="text-foreground/70 mt-2">Manage your account, authentication, and institutional settings here. Ask to wire up login & wallet when ready.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="border rounded-lg p-4">Coming soon: Account Settings</div>
        <div className="border rounded-lg p-4">Coming soon: Subscription</div>
      </div>
    </div>
  );
}
