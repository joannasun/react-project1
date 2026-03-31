import { useState } from "react";

function ChildCom(props) {
    const [num, setNum] = useState(props.num)

    const handleAdd = ()=>{
        let _num = props.num
        _num += 1
        setNum(_num)
        props.setParentNum(_num)
    }
    return(
        <div>
            <h2>{num}</h2>
            <button onClick={handleAdd.bind(this)}>add</button>
        </div>
    )
}

export default ChildCom