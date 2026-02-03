"use client"

import React from "react"

import { useState } from "react"
import { Check, Pencil, Trash2, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"

interface TodoItemProps {
  id: string
  text: string
  completed: boolean
  onUpdate: (id: string, text: string) => void
  onDelete: (id: string) => void
  onToggle: (id: string) => void
}

export function TodoItem({ id, text, completed, onUpdate, onDelete, onToggle }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(text)

  const handleSave = () => {
    if (editText.trim()) {
      onUpdate(id, editText.trim())
      setIsEditing(false)
    }
  }

  const handleCancel = () => {
    setEditText(text)
    setIsEditing(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSave()
    } else if (e.key === "Escape") {
      handleCancel()
    }
  }

  return (
    <div className="group flex items-center gap-3 rounded-lg border border-border bg-card p-4 transition-all hover:border-primary/20 hover:shadow-sm">
      {isEditing ? (
        <div className="flex flex-1 items-center gap-2">
          <Input
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1"
            autoFocus
          />
          <Button size="icon" variant="ghost" onClick={handleSave} className="h-8 w-8 text-emerald-600 hover:bg-emerald-50 hover:text-emerald-700">
            <Check className="h-4 w-4" />
            <span className="sr-only">Save</span>
          </Button>
          <Button size="icon" variant="ghost" onClick={handleCancel} className="h-8 w-8 text-muted-foreground hover:bg-muted">
            <X className="h-4 w-4" />
            <span className="sr-only">Cancel</span>
          </Button>
        </div>
      ) : (
        <>
          <Checkbox
            checked={completed}
            onCheckedChange={() => onToggle(id)}
            className="h-5 w-5"
          />
          <span className={`flex-1 text-sm transition-all ${completed ? "text-muted-foreground line-through" : "text-foreground"}`}>
            {text}
          </span>
          <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setIsEditing(true)}
              className="h-8 w-8 text-muted-foreground hover:bg-accent hover:text-foreground"
            >
              <Pencil className="h-4 w-4" />
              <span className="sr-only">Edit task</span>
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={() => onDelete(id)}
              className="h-8 w-8 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
              <span className="sr-only">Delete task</span>
            </Button>
          </div>
        </>
      )}
    </div>
  )
}
