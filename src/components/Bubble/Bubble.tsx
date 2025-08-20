"use client"
import BubbleUI from "react-bubble-ui";
import "react-bubble-ui/dist/index.css";
import { Child } from "./Child";


const staticData = [
    { name: "Item 1", image: "/css-logo.png", color: "#1E88E5" },
    { name: "Item 2", image: "/html-logo.png", color: "#0D47A1" },
    { name: "Item 3", image: "/js-logo.webp", color: "#42A5F5" },
    { name: "Item 4", image: "/react-logo.png", color: "#2196F3" },
    { name: "Item 5", image: "/nodejs-logo.webp", color: "#1565C0" },
    { name: "Item 1", image: "/pug-logo.png", color: "#1976D2" },
    { name: "Item 2", image: "/tailwind-logo.png", color: "#0D47A1" },
    { name: "Item 3", image: "/sass-logo.png", color: "#64B5F6" },

];



const children = staticData.map((data, i) => {
    return <Child data-item={data} className="w-full h-full rounded-[50px]" key={i}/>   
});

export default function Bubble(props: any) {
	const options = {
		size: 180,
		minSize: 20,
		gutter: 8,
		provideProps: true,
		numCols: 6,
		fringeWidth: 160,
		yRadius: 130,
		xRadius: 220,
		cornerRadius: 50,
		showGuides: false,
		compact: true,
		gravitation: 5
	}


	return (<BubbleUI options={options} className="w-full h-[500px] max-w-[1000px] rounded-[50px]">
		{children}
	</BubbleUI>)
};