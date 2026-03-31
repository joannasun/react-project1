import React from 'react'
import styles from './test1.module.css'
class Test2 extends React.Component {
    constructor(props){
        super(props)
        this.state = {            
            age: 12,
            arr: [12,3],
            isShow: true
        }
    }
   
    render(){
        console.log('render')
        
        function changeShow(num){
            this.setState({isShow: !this.state.isShow,
                arr: [...this.state.arr, num]
            })
        }
       return (
        <div className={styles['test1']}>{this.state.age}
        <br />
         {this.state.isShow && <div>isShow{this.state.arr[this.state.arr.length - 1]}</div>}

         <button onClick={changeShow.bind(this,123)}>click {this.state.isShow ? 'show' : 'hide'}</button>
        </div>
       
       )
    }

    componentDidMount(){
        console.log('componentDidMount')
        // setTimeout(() => {
        //     this.setState({age: 456})
        // }, 1000);
    }
}

export default Test2