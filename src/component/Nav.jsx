import { NavLink } from "react-router-dom"
import allStyle from './test1.module.css'

function Nav(){
    return(
        <div>
            <h1>Nav</h1>
            <NavLink to='/menu1' className={ (obj)=> obj.isActive ? allStyle['active'] : ''}>
            menu1
            </NavLink>
            <NavLink to='/menu2'  className={ (obj)=> obj.isActive ? allStyle['active'] : ''}>
             menu2
            </NavLink>
            <NavLink to='/menu3'  className={ (obj)=> obj.isActive ? allStyle['active'] : ''}>
             menu3
            </NavLink>
        </div>
    )
}

export default Nav