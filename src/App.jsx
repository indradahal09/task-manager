
import DisplayTask from "./components/DisplayTask";
import Input from "./components/Input";
import SideBar from "./components/SideBar";

function App() {
  
  return (
    <div className="flex justify-center p-2">
      <div className="mr-10 w-[11vw]">
        <SideBar />
      </div>
      
      <div className="flex flex-col gap-4">
        <Input />
        <DisplayTask  />
      </div>
    </div>
  )
}

export default App;