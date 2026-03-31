import { useState, useEffect, useMemo} from "react"
import styled from 'styled-components';
import styles from './test1.module.css'
import classNames from "classnames/bind";
import ChildCom from "./ChildCom";

const cls = classNames.bind(styles)
const MyTitle = styled.h1`color: red; fontSize: 20px`;

function Test1(){
   let [name, setName] = useState({a:123, b: 789});
   let [ arr, setArr] =useState([{title:1, text:11,id:1}, {title: 2, text:222, id:2}])
   const [num, setPNum] = useState(100)
   let b = "qq";
   console.log('render1')

// render() 必须是“纯函数”，只负责根据 state/props 返回 UI。
// 副作用（定时器、请求、订阅）放到生命周期里，比如 componentDidMount()。

   useEffect(()=>{
    console.log('useEffect')
    const timer = setTimeout(() => {
        console.log('render................')
    
        const test = {
            ...name,
            c: 999,
            a: 8888,
            
        }
        setName( test)
       }, 1000);
       return ()=>clearTimeout(timer)
   },[])

    const plus = useMemo(()=>{
        return name.a + name.b

    },[name])
    return(
        <div className={cls('test1','test2')}>
                <h1>test1 usestate {plus}</h1>
            <MyTitle>title</MyTitle>
            <p>{name.a}</p>
            <p>{name.c}</p>
            <h1>props父子传值{num}</h1>
            <ChildCom num ={num} setParentNum={setPNum}></ChildCom>
            <p>{b}</p>
            {
                arr.map((item) => {
                    return(
                        <div key={item.id}>
                            <h1>{item.title}</h1>
                            <p>{item.text}</p>
                        </div>
                    )
                    
                })
            }

        </div>
    )
   
}

export default Test1