import { useState } from "react";

function Calculator() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [op, setOp] = useState("");
  const [toggle, setToggle] = useState(false);
  const [result, setResult] = useState(null);

  const handleNumber = (num) => {
    if (result !== null) {
      setResult(null);
      setNum1(num);
      setNum2("");
      setToggle(false);
      return;
    }

    toggle
      ? setNum2((prev) => prev + num)
      : setNum1((prev) => prev + num);
  };

  const handleOperator = (operator) => {
    if (num1 === "") return;
    setToggle(true);
    setOp(operator);
  };

  const handleCalculation = () => {
    const n1 = Number(num1);
    const n2 = Number(num2);

    switch (op) {
      case "+":
        setResult(n1 + n2);
        break;
      case "-":
        setResult(n1 - n2);
        break;
      case "*":
        setResult(n1 * n2);
        break;
      case "/":
        setResult(n2 === 0 ? "Error" : n1 / n2);
        break;
      default:
        return;
    }
  };

  const display = result !== null ? result : (toggle ? num2 : num1 || "0");

  return (
    <div className="calculator">
      <div className="display">{display}</div>

      {/* Numbers */}
      <button onClick={() => handleNumber("7")}>7</button>
      <button onClick={() => handleNumber("8")}>8</button>
      <button onClick={() => handleNumber("9")}>9</button>

      <button onClick={() => handleNumber("4")}>4</button>
      <button onClick={() => handleNumber("5")}>5</button>
      <button onClick={() => handleNumber("6")}>6</button>

      <button onClick={() => handleNumber("1")}>1</button>
      <button onClick={() => handleNumber("2")}>2</button>
      <button onClick={() => handleNumber("3")}>3</button>

      <button className="zero" onClick={() => handleNumber("0")}>0</button>

      {/* Operators (right side) */}
      <button className="op add" onClick={() => handleOperator("+")}>+</button>
      <button className="op sub" onClick={() => handleOperator("-")}>-</button>
      <button className="op mul" onClick={() => handleOperator("*")}>×</button>
      <button className="op div" onClick={() => handleOperator("/")}>÷</button>

      {/* Equal */}
      <button className="equal" onClick={handleCalculation}>=</button>
    </div>
  );
}

export default Calculator;