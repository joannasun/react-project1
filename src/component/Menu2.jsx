import { Link, Outlet } from 'react-router-dom'
import store from '../store';
function Menu2() {
    console.log(store, store.getState())
    return (
        <div>
            <div>
                <h1>menu2</h1>
                {/* <h2>{store.getState().reducer.toString()}</h2> */}
                <div>
                    <Link to="apple">apple</Link>
                    <Link to="orange">orange</Link>
                </div>
            </div>
            {/* 嵌套路由子页面会渲染到这里 */}
            <Outlet />
        </div>
    );
}

export default Menu2