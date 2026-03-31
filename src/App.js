import './App.css';
import Test1 from './component/test1';
import Test2 from './component/test2';
import TableList from './component/TableList';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Nav from './component/Nav';
import routes from './routes';


function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          {routes.map((item) => {
            if (item?.children) {
              return (
                <Route path={item.path} element={<item.element />} key={item.path}>
                  {item.children.map((child) => (
                    <Route key={child.path} path={child.path} element={<child.element />} />
                  ))}
                </Route>
              );
            }

            return <Route path={item.path} element={<item.element />} key={item.path} />;
          })}

        </Routes>
        <Nav></Nav>
        <Test1></Test1>
        <Test2></Test2>
        <TableList></TableList>
      </BrowserRouter>
    </div>
  );
}

export default App;
