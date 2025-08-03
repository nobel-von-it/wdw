import React from "react";
import ReactDOM from "react-dom/client";

function App() {
    const [count, setCount] = React.useState(0);

    const inc = () => setCount(count + 1);
    const dec = () => setCount(count - 1);
    const reset = () => setCount(0);

    return (
        <div>
            <h1>Counter: {count}</h1>
            <ol>
                <li><button onClick={inc}>Increment</button></li>
                <li><button onClick={dec}>Decrement</button></li>
                <li><button onClick={reset}>Reset</button></li>
            </ol>
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);