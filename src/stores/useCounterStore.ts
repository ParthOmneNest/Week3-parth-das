import { create } from "zustand";

interface CounterState {
    count: number
    mul:number
    increment: () => void
    decrement: () => void
    reset: () => void
    incrementBy: (amount: number) => void
    decrementBy: (amount: number) => void
    multiplyBy:(amount:number) =>void
}

// here extra () is added for TS can correctly infer the types if later middleware is added
// if want to read a store value outside react component :- useCounter.getState().count

// every time create 2 files- CounterDisplay only subsribes to count i.e state creation 
// Counter subsribes to actions i.e the react stuff which is supposed to be done
export const useCounter = create<CounterState>()((set) => ({

    count: 0,
    mul:1,
    increment: () => set((state) => ({ count: state.count + 1 })),
    decrement: () => set((state) => ({ count: state.count - 1 })),
    reset: () => set(() => ({ count: 0 })),

    incrementBy: (amount) => set((state) => ({ count: state.count + amount })),
    decrementBy: (amount) => set((state) => ({ count: state.count - amount })),
    multiplyBy:(amount) => set((state) => ({ mul: state.count * amount }))
}));