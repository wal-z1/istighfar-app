import { useState } from "react";
import { loadDailyValue, saveDailyValue } from "./utils/dailyStorage";

const STORAGE_KEY = "istighfar-count";

export default function Counter() {
	const [count, setCount] = useState(() => loadDailyValue(STORAGE_KEY, 0));

	const increment = () => {
		const next = count + 1;
		setCount(next);
		saveDailyValue(STORAGE_KEY, next);
	};

	return (
		<div
			style={{
				minHeight: "100vh",
				backgroundColor: "#d4f1d4",
				display: "flex",
				justifyContent: "center",
				alignItems: "center",
				margin: 0,
				fontFamily: "Arial, sans-serif",
			}}>
			<div
				style={{
					backgroundColor: "#a8e6a8",
					padding: "60px 40px",
					borderRadius: "20px",
					boxShadow: "0 10px 30px rgba(0, 100, 0, 0.1)",
					textAlign: "center",
				}}>
				<h1
					style={{
						fontSize: "48px",
						color: "#2d5a2d",
						margin: "0 0 40px 0",
						direction: "rtl",
					}}>
					استغفر الله
				</h1>

				<p
					style={{
						fontSize: "32px",
						color: "#3d7a3d",
						margin: "0 0 30px 0",
						fontWeight: "bold",
					}}>
					{count}
				</p>

				<button
					onClick={increment}
					style={{
						backgroundColor: "#4a9d4a",
						color: "white",
						border: "none",
						padding: "15px 40px",
						fontSize: "18px",
						borderRadius: "10px",
						cursor: "pointer",
						fontWeight: "bold",
						transition: "all 0.3s ease",
					}}
					onMouseEnter={(e) => {
						e.target.style.backgroundColor = "#2d7a2d";
						e.target.style.transform = "scale(1.05)";
					}}
					onMouseLeave={(e) => {
						e.target.style.backgroundColor = "#4a9d4a";
						e.target.style.transform = "scale(1)";
					}}>
					Click Me
				</button>
			</div>
		</div>
	);
}
