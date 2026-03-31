import { useSearchParams, useParams, useLocation } from "react-router-dom"
function Orange(){
    const  { id = 9} = useParams() 
    // const useL = useLocation()
    // const [search, setSearch] = useSearchParams()
    // console.log(useL)
    // console.log(search.get('a') )
    return(
        <div>
            <h3>Orange</h3>
            url id: {id}
        </div>
    )
}

export default  Orange