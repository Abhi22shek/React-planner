import { create } from "zustand";
import { persist } from "zustand/middleware";


export const usePlanner = create(
    persist(
        (set) => ({
            tasks:[],
            addTasks:(payload) => set((state) =>({
                tasks:[...state.tasks, payload]
            })),
            deleteTasks:(payload) => set((state) =>({
                tasks:state.tasks.filter((task) => task.id !== payload)
            })),
            deleteAllTasks:() => set({tasks:[]}),
            updateTaskStatus: (id, newStatus) => set((state) => ({
                tasks: state.tasks.map(task => 
                    task.id === id 
                        ? { ...task, status: newStatus }
                        : task
                )
            }))
            
        }),
        {name:"planner"}
    )
)