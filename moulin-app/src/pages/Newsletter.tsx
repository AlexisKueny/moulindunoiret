import { useState } from "react";
import {Gallery} from "../common/Gallery";
import NewsletterData from "../assets/Newsletter.json";
import { MediaControls, PlayButton } from "../common/MediaControls";

const Newsletter = () => {
    const [selectedDisplay, setSelectedDisplay] = useState<string>("");
    const [isPlaying, setIsPlaying] = useState<boolean>(false);
   
    const getDisplay = () => {
        return <Gallery key="gallery" {...NewsletterData} />;
    };

        return (
            <div style={{ 
                display: "flex", 
                flexDirection: "column", 
                alignItems: "flex-start", 
                width: "100%", 
                paddingLeft: "48px", 
                paddingRight: "48px", 
                paddingBottom: "50px", 
                minHeight: selectedDisplay ? "100vh" : "auto" 
            }}>
                <MediaControls
                    selectedDisplay={selectedDisplay}
                    onDisplayChange={setSelectedDisplay}
                    tabs={[
                        { label: "Newsletter", value: "" },
                        ]}
                />
                <div style={{ 
                    display: "flex", 
                    justifyContent: "center", 
                    width: "100%", 
                    marginBottom: 20,
                    height: "550px"
                }}>
                    <div style={{ width: "30%", maxWidth: "1400px", height: "30%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        {getDisplay()}
                    </div>
                </div>
                {selectedDisplay === "Newsletter" && (
                    <div style={{ 
                        display: "flex", 
                        justifyContent: "center", 
                        width: "100%", 
                        marginTop: 20
                    }}>

                    </div>
                )}
            </div>  
        );
};

export default Newsletter;