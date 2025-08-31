import React, { useState, useEffect } from "react";

const Color = () => {
    const [bgColor, setBgColor] = useState("pink");

    useEffect(() => {
        document.body.style.backgroundColor = bgColor;

        return () => {
            document.body.style.backgroundColor = "";
        };
    }, [bgColor]);

    return (
        <div style={{ margin: "100px" }}>
            <button onClick={() => setBgColor("red")}>Red</button>
            <button onClick={() => setBgColor("blue")}>Blue</button>
            <button onClick={() => setBgColor("green")}>Green</button>
        </div>
    );
};

export default Color;