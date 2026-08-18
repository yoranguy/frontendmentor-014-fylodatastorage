// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'

import DataStorage, {
  type DataStorageProps,
} from "./features/datastorage/DataStorage";

import "./App.css";
import useFetch from "./useFetch";

function App() {
  // const [count, setCount] = useState(0)

  const dataURL = "/data/data.json";

  const {
    data,
    isLoading,
    error,
  }: { data: DataStorageProps[] | null; isLoading: boolean; error: null } =
    useFetch(dataURL);

  const test = true;
  const useData = true;

  return (
    <div className="flex flex-col flex-nowrap gap-[15px] justify-center items-center text-center min-h-dvh bg-[hsl(229,57%,11%)]">
    <>
      {useData &&
        console.log("App.tsx/JSON.stringify: " + JSON.stringify(data))}

      {test && isLoading && <div>Data is loading...</div>}
      {test && error && <div>Error: ${error}</div>}

      {data &&
        data.map((component: DataStorageProps) => {
          return <DataStorage key={component.id} {...component} />;
        })}

      {/* {data && <DataStorageStatic />} */}
    </>
    </div>
  );
}

export default App;
