import { useState } from "react";

export default function TextFrom(props) {
    const [text, setText] = useState("");

    const handleUpperCase = () => {
        setText(text.toUpperCase());
       props.showAlert("Converted to Uppercase!");
    };

    const handleLowerCase = () => {
        setText(text.toLowerCase());
       props.showAlert("Converted to Lowercase!");
    };

    const handleClear = () => {
        setText("");
       props.showAlert("Text Cleared!");
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(text);
       props.showAlert("Text Copied to Clipboard!");
    }
    const removeSpaces = () => {
        let newText = text.split(/[ ]+/);
        setText(newText.join(" "));
       props.showAlert("Extra Spaces Removed!");
    }

    return (
        <div>
            <div className="mb-3">
                <label htmlFor="exampleFormControlTextarea1" className="form-label">
                    Example textarea
                </label>
                <textarea
                    className="form-control"
                    id="exampleFormControlTextarea1"
                    rows="8"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                ></textarea>
            </div>

            <button className="btn btn-primary mx-2" onClick={handleUpperCase}>
                Convert to Uppercase
            </button>
            <button className="btn btn-primary mx-2" onClick={handleLowerCase}>
                Convert to LowerCase
            </button>
            <button className="btn btn-primary mx-2" onClick={handleClear}>
                Clear
            </button>
            <button className="btn btn-primary mx-2" onClick={handleCopy}>
                Copy Text
            </button>
            <button className="btn btn-primary mx-2" onClick={removeSpaces}>
                Remove Extra Spaces
            </button>
            <div className="container mt-3">
                <h1>Your Text Summary</h1>
                <p>{text.trim().split(/\s+/).filter(word => word.length > 0).length} words and {text.length} characters</p>
                <p>{0.008 * text.trim().split(/\s+/).filter(word => word.length > 0).length} Minutes read</p>
                <h3>Preview</h3>
                <p>{text}</p>
            </div>
        </div>
    );
}
