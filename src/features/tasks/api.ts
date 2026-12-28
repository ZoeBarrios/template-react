import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { api } from '@/lib/http'

export interface Task {
  id: string
  title: string
  done: boolean
}

const tasksKey = ['tasks']

export const useTasks = () =>
  useQuery({ queryKey: tasksKey, queryFn: () => api.get<Task[]>('/tasks') })

function useTaskMutation<T>(mutationFn: (variables: T) => Promise<unknown>) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn,
    onSettled: () => queryClient.invalidateQueries({ queryKey: tasksKey }),
  })
}

export const useCreateTask = () =>
  useTaskMutation((title: string) => api.post<Task>('/tasks', { title }))

export const useToggleTask = () =>
  useTaskMutation(({ id, done }: Task) => api.patch<Task>(`/tasks/${id}`, { done: !done }))

export const useDeleteTask = () => useTaskMutation((id: string) => api.delete(`/tasks/${id}`))
