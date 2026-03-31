import { useDispatch, useSelector } from "react-redux"
import {add, decrement } from '../store/reducer'
function Menu3(){
    const count = useSelector(state => state.new1)
    const dispatch = useDispatch()
    return(
        <div>
            <h1>Menu3 redux</h1>
            <h3>{count}</h3>
            <button onClick={() => dispatch(add())}>+1</button>
            <button onClick={() => dispatch(decrement())}>-1</button>
        </div>
    )
}

export default Menu3