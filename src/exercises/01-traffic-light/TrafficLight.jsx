import { useState } from 'react';
import './TrafficLight.css';

function TrafficLight() {
    // 상태 및 이벤트 함수 작성
    const [light, setLight] = useState('red');

    const messages = {
        red: '멈추세요!',
        yellow: '주의하세요!',
        green: '건너세요!',
    };

    const nextLight = {
        red: 'green',
        green: 'yellow',
        yellow: 'red',
    };

    const handleChange = () => {
        setLight((prev) => nextLight[prev]);
    };

    const handleReset = () => {
        setLight('red');
    };

    return (
        <main className="traffic-app">
            <h1>TRAFFIC LIGHT</h1>

            <div className="traffic-light">
                <div className={`light red ${light === 'red' ? 'active' : ''}`}></div>
                <div className={`light yellow ${light === 'yellow' ? 'active' : ''}`}></div>
                <div className={`light green ${light === 'green' ? 'active' : ''}`}></div>
            </div>

            <p className="message">{messages[light]}</p>

            <div className="actions">
                <button type="button" onClick={handleChange}>신호 변경하기</button>
                <button type="button" onClick={handleReset}>초기화</button>
            </div>
        </main>
    );
}

export default TrafficLight;