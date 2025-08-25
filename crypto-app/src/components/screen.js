import React, { useEffect, useState } from "react";
import axios from "axios";

function Screen() {
    const [data, setData] = useState([]);

    useEffect(() => {
        const data = async () => {
            try {
                const response = await axios.get("https://pokeapi.co/api/v2/");
                setData(response.data.data);
                console.log(response.data.data);
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };
        data();
    }, []);

    return (
        <>
            {/* Render your data here */}
        </>
    );
}

export default Screen;