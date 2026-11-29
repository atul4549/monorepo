import "./App.css";
import { Button } from "@repo/ui";
import { formatCurrency } from "@repo/utils";

function App() {
  return (
    <>
      <Button onClick={() => alert("hi")} />
      <Button onClick={() => alert(formatCurrency(145))} />
    </>
  );
}

export default App;
