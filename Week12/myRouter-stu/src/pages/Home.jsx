// ./src/pages/Home.jsx
import React from 'react';
import { BrowserRouter, Routes, Route, Link

} from "react-router-dom"
import Index from './Index.jsx';
import Topics from './Topics.jsx';
import About from './About.jsx';



function Home() {
    return (
        <BrowserRouter>
            <div>
                <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/topics">Topics</Link></li>
                    <li><Link to="/about">About</Link></li>
                </ul>
                <ul>
                    <Routes>
                        <Route path="/" element={ <Index/> }/>
                        <Route path="/topics" element={ <Topics /> }/>
                        <Route path="/about" element={ <About /> }/>
                    </Routes>
                </ul>
            </div>
        </BrowserRouter>
      
    );
}

export default Home;