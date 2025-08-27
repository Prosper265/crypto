import { useState, useEffect } from "react";
import Episodes from "./episode";


function FullProfile({ character }) {
    const [details, setDetails] = useState(null);

    useEffect(() => {
        if (character) {
            setDetails(character);
        }
    }, [character]);

    if (!details) {
        return <div>Loading...</div>;
    }

    return(
        <>
            <div className="full-profile">
                <div>
                    <h2>{details.name}</h2>
                    <img src={details.image} alt={details.name} />
                    <p><strong>Species:</strong> {details.species}</p>
                </div>
                <div className="episode">
                    <h3>Featured Episodes:</h3>
                    <div className="episode-list">
                        {details.episode.map((ep, index) => (
                            <Episodes key={index} ep_api={ep} />
                        ))}
                    </div>
                </div>
            </div> 
        </>
    );
}

export default FullProfile;