import One from "./components/One";
import Three from "./components/Three";
import Title from "./components/Title";
import Two from "./components/Two";

export default function App(){
    return(
        <>
        <Title/>
        <div class="container">
          <One/>
          <Two/>
          <Three/>
        </div>
       
        </>
    );
}