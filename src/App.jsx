import "./App.css";
import Users from "./components/users";

function App() {
  return (
    <>
      <Users name="fahim" age="29" isMarried={false} />
      {/* <Users name="rakib" age="26" isMarried={true} /> */}
    </>
  );
}

export default App;
