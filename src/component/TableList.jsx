import React from "react";
import classNames from "classnames/bind";
import styles  from "./test1.module.css";

const cls = classNames.bind(styles)

class TableList extends React.Component{
    constructor(props){
        super(props)
        let allLength = 0
        this.state = {
            goods: [{

                id:1,
                name: 'apple'
            }, {
                id:2,
                name: 'banana'
            }],
            currentGood: '',
            people: [{

                id:1,
                name: 'bob'
            }, {
                id:2,
                name: 'lily'
            }],
            currentChannel: 1
        }
    }
    // compute
    get allLength(){
        return this.state.goods.length + this.state.people.length
    }
    set allLength(val){
        return val
    }
    render(){
        
        function handleClick(){
            let _arrr = this.state.goods || []
            const addGood = {id: _arrr.length + 1, name: this.state.currentGood}
            _arrr.push(addGood)
            this.setState({
                goods: _arrr
            })
            console.log(this.state.goods.length)
         
        }
        //v-model
        const handleChange = (e)=>{
            console.log(e.target.value)
            this.setState({
                currentGood: e.target.value
            })
        }
        const handleToggle = (type) =>{
            this.setState({
                currentChannel: type
            },()=>{
                // watch
            console.log(this.state.currentChannel)
            })
        }
        return(
            <div>
                <h1>good list{this.allLength}</h1>
                <div className={cls('container')}>
                    <div onClick={handleToggle.bind(this, 1)}>goods</div>
                    <div onClick={handleToggle.bind(this, 2)}>people list</div>
                </div>
                <div>
                    <div className={cls('input')}>
                        <input type="text" value={this.state.currentGood} onChange={handleChange.bind(this)}/>
                        <button onClick={handleClick.bind(this)}>add</button>
                    </div>
                    <div className={cls('list')}>
                        {
                            this.state.currentChannel ==1 && this.state.goods.map(item =>{
                                return(
                                    <div key ={item.id}>{item.name}</div>
                                )
                            })
                        }
                        {
                            this.state.currentChannel ==2 && this.state.people.map(item =>{
                                return(
                                    <div key ={item.id}>{item.name}</div>
                                )
                            })
                        }
                    </div>
                </div>
                
            </div>
        )
    }
}

export default TableList