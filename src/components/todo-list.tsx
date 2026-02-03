"use client"

import { useState } from "react"
import { CheckCircle2, Circle, ListTodo } from "lucide-react"
import { TodoItem } from "@/components/todo-item"
import { TodoForm } from "@/components/todo-form"
import { Button } from "@/components/ui/button"

interface Todo {
  id: string
  text: string
  completed: boolean
}

type FilterType = "all" | "active" | "completed"

export function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: "1", text: "Complete project documentation", completed: false },
    { id: "2", text: "Review pull requests", completed: true },
    { id: "3", text: "Deploy to production", completed: false },
  ])
  const [filter, setFilter] = useState<FilterType>("all")

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      text,
      completed: false,
    }
    setTodos([newTodo, ...todos])
  }

  const updateTodo = (id: string, text: string) => {
    setTodos(todos.map((todo) => (todo.id === id ? { ...todo, text } : todo)))
  }

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  const toggleTodo = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed
    if (filter === "completed") return todo.completed
    return true
  })

  const activeCount = todos.filter((todo) => !todo.completed).length
  const completedCount = todos.filter((todo) => todo.completed).length

  return (
    <div className="flex flex-col gap-6">
      <TodoForm onAdd={addTodo} />

      <div className="flex items-center justify-between border-b border-border pb-4">
        <div className="flex gap-2">
          <Button
            variant={filter === "all" ? "default" : "ghost"}
            size="sm"
            onClick={() => setFilter("all")}
            className="gap-2"
          >
            <ListTodo className="h-4 w-4" />
            All ({todos.length})
          </Button>
          <Button
            variant={filter === "active" ? "default" : "ghost"}
            size="sm"
            onClick={() => setFilter("active")}
            className="gap-2"
          >
            <Circle className="h-4 w-4" />
            Active ({activeCount})
          </Button>
          <Button
            variant={filter === "completed" ? "default" : "ghost"}
            size="sm"
            onClick={() => setFilter("completed")}
            className="gap-2"
          >
            <CheckCircle2 className="h-4 w-4" />
            Completed ({completedCount})
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {filteredTodos.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border py-12 text-center">
            <ListTodo className="mb-4 h-12 w-12 text-muted-foreground/50" />
            <p className="text-sm text-muted-foreground">
              {filter === "all"
                ? "No tasks yet. Add your first task above!"
                : filter === "active"
                ? "No active tasks. Great job!"
                : "No completed tasks yet."}
            </p>
          </div>
        ) : (
          filteredTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              id={todo.id}
              text={todo.text}
              completed={todo.completed}
              onUpdate={updateTodo}
              onDelete={deleteTodo}
              onToggle={toggleTodo}
            />
          ))
        )}
      </div>
    </div>
  )
}
