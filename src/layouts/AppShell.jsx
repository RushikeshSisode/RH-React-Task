function AppShell({ children }) {
  return (
    <div className="min-h-screen bg-[var(--color-rh-canvas)] text-[var(--color-rh-ink)] antialiased">
      <div className="mx-auto w-full max-w-[1540px] px-4 sm:px-6 lg:px-8 xl:px-10">
        {children}
      </div>
    </div>
  );
}

export default AppShell;
