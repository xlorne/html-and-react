import React from "react";
import "./Demo2.css";
import { Button, message, Modal } from "antd";

const Demo2 = ()=>{

    const [visible,setVisible] = React.useState(false);

    return (
        <div className="demo2">
            React Demo2
            <Button onClick={() => {
                setVisible(true);
            }}>demo2</Button>

            <Modal 
                open={visible}
                title="Demo2"
                onCancel={()=>{
                    setVisible(false);
                }}
                style={{
                    width:'80%'
                }}
            >
                这是一个测试React界面

            </Modal>
        </div>
    )
}

export default Demo2;