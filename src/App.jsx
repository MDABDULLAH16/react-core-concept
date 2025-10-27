import { useReducer } from "react";
import "./App.css";

const createReducer = (state, action) => {
  // console.log(state,'state');
  // console.log(action, 'action');

  // if (action === "increment") {
  //   return state + 1;
  // }else if (action==='decrement') {
  //   return state-1
  // }
  switch (action.type) {
    case "increment": {
      return state + action.payload;
    }
    case "decrement": {
      return state - action.payload;
    }

    default:
      state;
      break;
  }
};

function App() {
  const [count, dispatch] = useReducer(createReducer, 10);
  console.log("i am rendering");

  return (
    <>
      <h1>Count {count}</h1>
      <button onClick={() => dispatch({ type: "increment", payload: 1 })}>
        increase by 1
      </button>
      <button onClick={() => dispatch({type:'increment',payload:5})}>increase by 5</button>
      <button onClick={() => dispatch({type:"decrement",payload:1})}>decrease by 1</button>
      <button onClick={() => dispatch({type:"decrement",payload:3})}>decrease by 3</button>
    </>
  );
}

export default App;
