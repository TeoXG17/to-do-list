import { CheckSquare } from "lucide-react"

export function TodoHeader() {
  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
            <CheckSquare className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-semibold text-foreground">TaskFlow</h1>
            <p className="text-xs text-muted-foreground">Stay organized, stay productive</p>
          </div>
        </div>
      </div>
    </header>
  )
}
