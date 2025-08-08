import "./App.css";
import Button from "./components/Button";
import Alert from "./components/Alert";


function App() {
  return (
    <div className="App">
      <div className="button-components-section">
        <Button color="#074EE8" text="Primary" />
        <Button color="#07A4E8" text="Secondary" />
      </div>
      <hr />
      <div className="alert-components-section">
        <Alert color="#F9C8C8" text="This is error alert box" svg="/image/assets/frown.svg"/>
        <Alert color="#F9D9C8" text="This is warning alert box" svg="/image/assets/alert-triangle.svg"/>
        <Alert color="#F9EBC8" text="This is info alert box" svg="/image/assets/alert-circle.svg"/>
        <Alert color="#CEF7CD" text="This is success alert box" svg="/image/assets/check-circle.svg"/>
      </div>
    </div>
  );
}

export default App;
