import { type } from "@testing-library/user-event/dist/type"
import store from "../store"
import { useEffect, useState } from "react"
import { connect } from "react-redux"

function Menu1(props){
    console.log('props', props)

    // const [val, setVal] = useState(store.getState())
    const handleClick = ()=>{
        // store.dispatch({type: 'add', val: 5})
        props.addObj(8)
    }
    const handleDel =()=>{
        props.delVal(5)
    }
    // useEffect(()=>{
    //     store.subscribe(()=>{
    //         setVal(store.getState())
    //     })
    // }, [])
    return(
        <div>
            <h1 onClick={handleClick.bind(this)}>pls click add arr  menu1</h1>
            {/* <h2>{val.toString()}</h2> */}
            {/* <h2>{props.reducer.toString()}</h2> */}


            <h1 onClick={handleDel.bind(this)}>pls click del</h1>
            <h2>{props.reducer2}</h2>

        </div>
    )
}

const mapStateToProps = (state)=>{
    return {
        ...state
    }
}
const actionObj = {
    delVal(val){
        return{
            type: 'del',
            val: val
        }
    },
    addObj(val){
        return{
            type: 'add',
            val: val

        }
    }
}
export default connect(mapStateToProps, actionObj)(Menu1)