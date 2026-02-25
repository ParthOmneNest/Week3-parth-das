import { useCounter } from "../../stores/useCounterStore";

export function CounterDisplay() {
    const {count,mul, increment,decrement,reset,incrementBy,decrementBy,multiplyBy} = useCounter()
    // select only actions we need from the store
    // actions are functions - they never change, selecting them does not cause unnecessary re-renders
    // const increment=useCounter((state)=> state.increment)
    const amount:number=20
    return (
        <div style={{ fontSize: '2rem', fontWeight: 'bold', margin: '16px 0' }}>
            multiply :{mul}
            <br/>
            Count: {count}
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>

            <button onClick={increment}>Inc</button>
            <button onClick={decrement}>Dec</button>
            <button onClick={reset}>Reset</button>
            <button onClick={()=>incrementBy(amount)}>+{amount}</button>
            <button onClick={()=>decrementBy(amount)}>-{amount}</button>
            <button onClick={()=>multiplyBy(10)}>multiply</button>
            </div>
        </div>
    )
}