export function TodoFooter() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-2xl flex-col items-center justify-between gap-2 px-4 py-4 text-center sm:flex-row sm:text-left">
        <p className="text-sm text-muted-foreground">
          {currentYear} TaskFlow. All rights reserved.
        </p>
        <p className="text-xs text-muted-foreground">
          Built with Next.js
        </p>
      </div>
    </footer>
  )
}
