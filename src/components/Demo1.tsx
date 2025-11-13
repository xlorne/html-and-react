import "./Demo1.css";
import { Button, message } from "antd";

const Demo1 = () => {

    return (
        <div className="demo1">
            React Demo1
            <Button onClick={() => {
                message.success('demo1')
            }}>demo1</Button>
        </div>
    )
}

export default Demo1;