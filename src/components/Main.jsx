import React, { useState } from "react";
import "./Main.css";

function Main() {
    const [data, setdata] = useState({ weight: 0, height: 0, bmi: null });

    return (
        <div className="main">
            <h1>BMI CALCULATOR</h1>

            <input
                placeholder="Enter your weight"
                type="text"
                onChange={(e) =>
                    setdata((prev) => ({ ...prev, weight: e.target.value }))
                }
            />

            <input
                placeholder="Enter your height"
                type="text"
                onChange={(e) =>
                    setdata((prev) => ({ ...prev, height: e.target.value }))
                }
            />
            <button
                onClick={() => {
                    setdata((prev) => {
                        if (data.weight != 0 && data.height != 0) {
                            return {
                                ...prev,
                                bmi:
                                    Math.round(
                                        (data.weight /
                                            (data.height * data.height)) *
                                            10000 *
                                            10,
                                    ) / 10,
                            };
                        } else {
                            return { ...prev, bmi: "Invalid Data" };
                        }
                    });
                }}
            >
                check
            </button>
            {data.bmi != null && (
                <div>
                    <p>your bmi is : </p>
                    <h3 style={{ margin: "0px", padding: "0px" }}>
                        {data.bmi}
                    </h3>
                </div>
            )}
        </div>
    );
}

export default Main;
