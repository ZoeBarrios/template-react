import { Trash2 } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { FormError } from '@/components/form'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { errorMessage } from '@/lib/http'
import { cn } from '@/lib/utils'
import { useCreateTask, useDeleteTask, useTasks, useToggleTask, type Task } from './api'

export function TasksPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Tareas</h1>
      <NewTask />
      <TaskList />
    </div>
  )
}

function NewTask() {
  const [title, setTitle] = useState('')
  const createTask = useCreateTask()

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (!title.trim()) return
    createTask.mutate(title, { onSuccess: () => setTitle('') })
  }

  return (
    <form onSubmit={submit} className="flex gap-2">
      <Input
        aria-label="Nueva tarea"
        placeholder="¿Qué hay que hacer?"
        maxLength={200}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <Button type="submit" disabled={createTask.isPending}>
        Agregar
      </Button>
    </form>
  )
}

function TaskList() {
  const { data: tasks, isPending, error } = useTasks()

  if (isPending) return <p className="text-muted-foreground">Cargando…</p>
  if (error) return <FormError message={errorMessage(error)} />
  if (tasks.length === 0) return <p className="text-muted-foreground">Todavía no hay tareas.</p>

  return (
    <ul className="divide-y rounded-xl border bg-card">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  )
}

function TaskItem({ task }: { task: Task }) {
  const toggleTask = useToggleTask()
  const deleteTask = useDeleteTask()

  return (
    <li className="flex items-center gap-2 py-1 pr-1 pl-4">
      <label className="flex min-w-0 flex-1 items-center gap-3 py-2">
        <input
          type="checkbox"
          className="size-4.5 shrink-0 accent-primary"
          checked={task.done}
          disabled={toggleTask.isPending}
          onChange={() => toggleTask.mutate(task)}
        />
        <span
          className={cn('min-w-0 break-words', task.done && 'text-muted-foreground line-through')}
        >
          {task.title}
        </span>
      </label>
      <Button
        variant="ghost"
        size="icon"
        aria-label={`Borrar ${task.title}`}
        disabled={deleteTask.isPending}
        onClick={() => deleteTask.mutate(task.id)}
      >
        <Trash2 />
      </Button>
    </li>
  )
}
