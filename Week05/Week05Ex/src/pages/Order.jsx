// ./src/pages/Order.jsx
import { useState } from "react";

function Order(){
    const [hasEspresso,setEspresso]=useState(false);
    const [hasAmericano,setAmericano]=useState(false);
    const [hasLatte,setLatte]=useState(false);
    const sum=()=>{
        let value = 0;
        value += hasEspresso ? 2800 : 0;
        value += hasAmericano ? 3000 : 0;
        value += hasLatte ? 3500 : 0;
        return value;
    }
    return (
        <div>
            <h1>Order</h1>
            <h2>메뉴판</h2>
            <dl>
                <dt>에스프레소</dt>
                <dd>
                    2,800원
                    <small>
                        <button onClick={()=>{setEspresso(!hasEspresso)}}>
                            {hasEspresso ? '선택해제' : '선택'}
                        </button>
                    </small>
                </dd>
                <dt>아메리카노</dt>
                <dd>
                    3,000원
                    <small>
                        <button onClick={()=>{setAmericano(!hasAmericano)}}>
                            {hasAmericano ? '선택해제' : '선택'}
                        </button>
                    </small>
                </dd>
                <dt>라떼</dt>
                <dd>
                    3,500원
                    <small>
                        <button onClick={()=>{setLatte(!hasLatte)}}>
                            {hasLatte ? '선택해제' : '선택'}
                        </button>
                    </small>
                </dd>
            </dl>
            <hr />
            <h2>주문서</h2>
            <ul>
                {hasEspresso && <li>에스프레소</li>}
                {hasAmericano && <li>아메리카노</li>}
                {hasLatte && <li>라떼</li>}
            </ul>
            <p>합계: { sum() }원</p>
            <div>
                <button>주문하기</button>
            </div>
        </div>
    );
};

export default Order;