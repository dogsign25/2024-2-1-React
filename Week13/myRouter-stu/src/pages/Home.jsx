// ./src/pages/Home.jsx
import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link


} from "react-router-dom"
import Index from './Index';
import Topics from './Topics';
import About from './About';
import IterationSamople from './IterationSample';

const routes = [
    {
    path:'/',
    element:<Index/>,
    },
    {
    path:'/topics',
    element:<Topics/>,
    },
    {
    },
    {
    path:'/about',
    element:<About/>,
    },
    {
    path:'/iteration',
    element:<IterationSamople/>,
    }
]

function Home() {
    return (
       <Router>
        <div>
            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/topics">Topics</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/iteration">동적배열</Link></li>
            </ul>
            <ul>
                <Routes>
                    {routes.map((route) => {
                        return (
                            <>
                                <Route path={route.path} element={route.element}/>
                            </>
                        )
                    })}
                </Routes>
            </ul>
        </div>
      </Router>
    );
}

export default Home;