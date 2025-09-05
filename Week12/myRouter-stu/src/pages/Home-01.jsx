// ./src/pages/Home.jsx
import React from 'react';
import { BrowserRouter


} from "react-router-dom"

function Index() {
    return <h2>Home Page</h2>
};

function One() {
    return <h2>Page 1</h2>
};

function Two() {
    return <h2>Page 2</h2>
};

function Three() {
    return <h2>Page 3</h2>
};

function Home() {
    return (
        <BrowserRouter>
            <div>
                <Routes path="/" element={<Index/>}/>
                <Routes path="/1" element={<One/>}/>
                <Routes path="/2" element={<Two/>}/>
                <Routes path="/3" element={<Three/>}/>
            </div>
        </BrowserRouter>
      
    );
}

export default Home;