import Menu1 from './component/Menu1';
import Menu2 from './component/Menu2';
import Menu3 from './component/Menu3';
import Apple from './component/Apple';
import Orange from './component/Orange'

const routes = [
    {
        path: '/menu1',
        element: Menu1,
    },
    {
        path: '/menu2',
        element: Menu2,
        children: [
            {
                path: 'apple',
                element: Apple
            },
            {
                path: 'orange',
                element: Orange
            },
            {
                path: 'apple/:id',
                element: Orange
            },
        ]
    },
    {
        path: '/menu3',
        element: Menu3
    }
]

export default routes