import "./App.css";
import { Button } from "./components/Button";
import {  Alert } from "./components/Alert";

function App() {
  return (
    <div className="App">
      <div className="button-container">
        {/* Render ตัว Button 2 แบบ */}
        <Button bgcolor="#DE5753" text="Error" />
        <Button bgcolor="#26B795" text="Success" />
        
      </div>
      <hr />
      <div className="alert-components-section">
        {/* Render ตัว Alert 4 แบบ */}
        <Alert bgcolor="#F9C8C8" text="This is error alert box" icon="src/assets/frown.svg" />
        <Alert bgcolor="#F9D9C8" text="This is warning alert box" icon="src/assets/alert-triangle.svg" />
        <Alert bgcolor="#F9EBC8" text="This is info alert box" icon="src/assets/alert-circle.svg" />
        <Alert bgcolor="#CEF7CD" text="This is success alert box" icon="src/assets/check-circle.svg" />
      </div>
    </div>
  );
}

export default App;
