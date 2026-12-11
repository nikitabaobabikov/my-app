export const CounterButton = () => {
    const [count, setCount] = useState<number>(0);
    
    let myCount = 0;
    let incMyCount = () => myCount++;

    return (
        <>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          {hook} Count is {count}
        </button>
    )
}