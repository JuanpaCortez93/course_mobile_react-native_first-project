import { useState } from "react";

const useCount = () => {
  
    const [count, setCount] = useState(0);
        
    const increaseBy = (n : number) => {
        if(count < 0) return;
        else setCount(count + n);
    }

    const resetCount = () => {
        setCount(0);
    }

    return {
        count,
        increaseBy,
        resetCount
    }
}

export default useCount
