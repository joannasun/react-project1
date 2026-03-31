import { useNavigate } from "react-router-dom"
function Apple(){
    console.log('apple')
    const arr = [1,2,3]
    const navigate = useNavigate()
    const jump = (id) =>{
        navigate(`/menu2/apple/${id}`)
    }
    return(
        <div>
            apple
            {
                arr .map((item, index)=>{
                    return ( <div onClick={jump.bind(this, index)}>{item}</div>)
                })
            }
        </div>
    )
}

export default  Apple