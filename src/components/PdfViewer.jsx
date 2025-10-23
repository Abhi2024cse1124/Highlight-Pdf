


// import React, { useEffect } from "react";

// const PdfViewer = ({ highlight }) => {
// useEffect(() => {
// const highlightText = () => {
//     const iframe = document.getElementById("pdf-frame");
//     if (!iframe) return;

//     const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;

//     if (highlight) {
//     const textLayer = iframeDoc.body.innerHTML;
//     const updatedText = textLayer.replace(
//         /Gain on sale of non-current assets, etc/gi,
//         '<mark style="background-color: yellow;">Gain on sale of non-current assets, etc</mark>'
//     );
//     iframeDoc.body.innerHTML = updatedText;
//     }
// };

// highlightText();
// }, [highlight]);

// return (
// <iframe
//     id="pdf-frame"
//     src="/Maersk_Q2_2025_Interim_Report.pdf"
//     className="pdf-viewer"
//     title="Maersk Report"
// ></iframe>
// );
// };

// export default PdfViewer;



import React, { useEffect } from "react";

const PdfViewer = ({ highlight }) => {
useEffect(() => {
const highlightText = () => {
    const iframe = document.getElementById("pdf-frame");
    if (!iframe) return;

    const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;

    if (highlight) {
    const textToFind = "Gain on sale of non-current assets, etc";
    const bodyHTML = iframeDoc.body.innerHTML;

    const updatedHTML = bodyHTML.replace(
        new RegExp(textToFind, "gi"),
        `<mark id="highlighted-text" style="background-color: yellow;">$&</mark>`
    );

    iframeDoc.body.innerHTML = updatedHTML;

    // Scroll to highlighted text
    setTimeout(() => {
        const markElement = iframeDoc.getElementById("highlighted-text");
        if (markElement) {
        markElement.scrollIntoView({
            behavior: "smooth",
            block: "center",
        });
        }
    }, 300);
    }
};

highlightText();
}, [highlight]);

return (
<iframe
    id="pdf-frame"
    src="/Maersk_Q2_2025_Interim_Report.pdf"
    className="pdf-viewer"
    title="Maersk Report"
></iframe>
);
};

export default PdfViewer;

