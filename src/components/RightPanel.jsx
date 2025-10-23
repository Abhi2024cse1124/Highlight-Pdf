

// import React from "react";

// const RightPanel = ({ onClickHighlight }) => {
// return (
// <div className="text-container">
//     <h2>Analysis</h2>
//     <p>
//     No extraordinary or one-off items affecting EBITDA were reported in Maersk’s Q2 2025 results.
//     The Terminals segments <b>[1][2]</b>. Gains or losses from asset sales, which could
//     qualify as extraordinary items, are shown separately, not EBITDA <button onClick={onClickHighlight}>[3]</button>.
//     Hence, Q2 2025 EBITDA reflects core operating activities without one-off extraordinary adjustments.
//     </p>

//     <h2>Findings</h2>
//     <p>
//     <b>Page 3 — Highlights Q2 2025:</b> EBITDA increase (USD 2.3 bn vs USD 2.1 bn prior year) attributed
//     to operational improvements; no mention of extraordinary or one-off items. [1]
//     </p>
//     <p>
//     <b>Page 5 — Review Q2 2025:</b> EBITDA rise driven by higher revenue and cost control across all
//     segments; no extraordinary gains or losses included. [2]
//     </p>
//     <p>
//     <b>Page 15 — Condensed Income Statement:</b> Gain on sale of non-current assets USD 25 m (vs USD
//     208 m prior year) reported separately below EBITDA; therefore, not part of EBITDA. [3]
//     </p>

//     <h2>Supporting Evidence</h2>
//     <p>
//     [1] “Maersk’s results continued to improve year-on-year… driven by volume and other revenue growth in
//     Ocean”
//     </p>
//     <p>
//     [2] “EBITDA increased to USD 2.3 bn (USD 2.1 bn)… driven by higher revenue and cost management… Ocean’s
//     Terminals’ EBITDA increased by USD 50 m.”
//     </p>
//     <p>
//     [3] “Gain on sale of non-current assets, etc., net 25 (208)… Profit before depreciation, amortisation
//     and impairment losses, etc. (EBITDA) 2,298.”
//     </p>
// </div>
// );
// };

// export default RightPanel;




import React from "react";

const RightPanel = ({ onClickHighlight }) => {
return (
<div className="text-container">
    <h2>Analysis</h2>
    <p>
    No extraordinary or one-off items affecting EBITDA were reported in Maersk’s Q2 2025 results.
    The Terminals segments <b>[1][2]</b>. Gains or losses from asset sales, which could
    qualify as extraordinary items, are shown separately, not EBITDA{" "}
    <button onClick={onClickHighlight}>[3]</button>.
    Hence, Q2 2025 EBITDA reflects core operating activities without one-off extraordinary adjustments.
    </p>

    <h2>Findings</h2>
    <p>
    <b>Page 3 — Highlights Q2 2025:</b> EBITDA increase (USD 2.3 bn vs USD 2.1 bn prior year) attributed
    to operational improvements; no mention of extraordinary or one-off items. [1]
    </p>
    <p>
    <b>Page 5 — Review Q2 2025:</b> EBITDA rise driven by higher revenue and cost control across all
    segments; no extraordinary gains or losses included. [2]
    </p>
    <p>
    <b>Page 15 — Condensed Income Statement:</b> Gain on sale of non-current assets USD 25 m (vs USD
    208 m prior year) reported separately below EBITDA; therefore, not part of EBITDA. [3]
    </p>

    <h2>Supporting Evidence</h2>
    <p>
    [1] “Maersk’s results continued to improve year-on-year… driven by volume and other revenue growth in
    Ocean”
    </p>
    <p>
    [2] “EBITDA increased to USD 2.3 bn (USD 2.1 bn)… driven by higher revenue and cost management… Ocean’s
    Terminals’ EBITDA increased by USD 50 m.”
    </p>
    <p>
    [3] “Gain on sale of non-current assets, etc., net 25 (208)… Profit before depreciation, amortisation
    and impairment losses, etc. (EBITDA) 2,298.”
    </p>
</div>
);
};

export default RightPanel;

