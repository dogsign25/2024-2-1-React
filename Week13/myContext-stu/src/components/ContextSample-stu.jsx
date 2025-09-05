// ./src/components/ContextSample.jsx
import React, {createContext} from 'react';

const UserInfo = createContext({
    name: "gdContext",
    id: "gdc"
});


function ContextSample() {
    return (
        <UserInfo.Provider value={{id: "alice", name: "aj"}}>
            <HelloContext />
        </UserInfo.Provider>
    );
}

const HelloContext = (props) => {
    return (
        <UserInfo.Consumer>
            {(value)=>(
                <div>
                    <h2>{value.id}</h2>
                    <strong>{value.name}</strong>
                    <HelloContextTwo/>
                </div>
            )}
        </UserInfo.Consumer>
    );
};

const HelloContextTwo = (props) => {
    return (
       <UserInfo.Consumer>
            {(value) => (
                <div>
                    <h3>{value.id}</h3>
                    <strong>{value.name}</strong>
                </div>
            )}
        </UserInfo.Consumer>
    );
};

export default ContextSample;