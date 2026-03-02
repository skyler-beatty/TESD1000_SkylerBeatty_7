"use client";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import SearchButton from "./SearchButton.js";
import SearchInput from "./SearchInput.js";

const boxStyle = {
	border: "1px solid #ccc",
	borderRadius: "8px",
	padding: "16px",
	margin: "8px",
	display: "flex",
	flexDirection: "column",
	gap: "8px",
	width: "fit-content",
};

const pageStyle = {
	display: "flex",
	flexDirection: "row",
	flexWrap: "wrap",
	padding: "16px",
	gap: "8px",
};

export default function Chat() {
	const [text, setText] = useState("");
	const [isSending, setIsSending] = useState(false);
	const timeoutRef = useRef(null);

	function handleSend() {
		setIsSending(true);
		timeoutRef.current = setTimeout(() => {
			alert("Sent!");
			setIsSending(false);
		}, 3000);
	}

	function handleUndo() {
		setIsSending(false);
		clearTimeout(timeoutRef.current);
	}

	return (
		<div style={pageStyle}>
			<div style={boxStyle}>
				<h3>Fix a broken chat input</h3>
				<input disabled={isSending} value={text} onChange={(e) => setText(e.target.value)} />
				<button disabled={isSending} onClick={handleSend}>
					{isSending ? "Sending..." : "Send"}
				</button>
				{isSending && <button onClick={handleUndo}>Undo</button>}
			</div>
			<Toggle />
			<Dashboard />
			<ChatTheSecond />
			<VideoPlayer />
			<Focus />
			<CatFriends />
			<FocusTheThird />
		</div>
	);
}

function Toggle() {
	const [isOn, setIsOn] = useState(false);
	return (
		<div style={boxStyle}>
			<h3>Fix a component failing to re-render</h3>
			<button onClick={() => setIsOn(!isOn)}>{isOn ? "On" : "Off"}</button>
		</div>
	);
}

function DebouncedButton({ onClick, children }) {
	const debouncedTimeoutRef = useRef(null);
	return (
		<button
			onClick={() => {
				clearTimeout(debouncedTimeoutRef.current);
				debouncedTimeoutRef.current = setTimeout(() => {
					onClick();
				}, 1000);
			}}
		>
			{children}
		</button>
	);
}

export function Dashboard() {
	return (
		<div style={boxStyle}>
			<h3>Fix debouncing</h3>
			<DebouncedButton onClick={() => alert("Spaceship launched!")}>Launch the spaceship</DebouncedButton>
			<DebouncedButton onClick={() => alert("Soup boiled!")}>Boil the soup</DebouncedButton>
			<DebouncedButton onClick={() => alert("Lullaby sung!")}>Sing a lullaby</DebouncedButton>
		</div>
	);
}

export function ChatTheSecond() {
	const textRef = useRef(null);

	function handleSend() {
		setTimeout(() => {
			alert("Sending: " + textRef.current.value);
		}, 3000);
	}

	return (
		<div style={boxStyle}>
			<h3>Read the latest state</h3>
			<input ref={textRef} />
			<button onClick={handleSend}>Send</button>
		</div>
	);
}

export function VideoPlayer() {
	const [isPlaying, setIsPlaying] = useState(false);
	const ref = useRef(null);

	function handleClick() {
		const nextIsPlaying = !isPlaying;
		setIsPlaying(nextIsPlaying);

		if (nextIsPlaying) {
			ref.current.play();
		} else {
			ref.current.pause();
		}
	}

	return (
		<div style={boxStyle}>
			<h3>Play and Pause the Video</h3>
			<button onClick={handleClick}>{isPlaying ? "Pause" : "Play"}</button>
			<video width="250" ref={ref} onPlay={() => setIsPlaying(true)} onPause={() => setIsPlaying(false)}>
				<source src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4" type="video/mp4" />
			</video>
		</div>
	);
}

export function Focus() {
	const inputRef = useRef(null);

	function handleClick() {
		inputRef.current.focus();
	}

	return (
		<div style={boxStyle}>
			<h3>Focus the search field</h3>
			<nav>
				<button onClick={handleClick}>Search</button>
			</nav>
			<input ref={inputRef} />
		</div>
	);
}

export function CatFriends() {
	const selectedRef = useRef(null);
	const [index, setIndex] = useState(0);

	return (
		<div style={boxStyle}>
			<h3>Scrolling an Image Carousel</h3>
			<nav>
				<button
					onClick={() => {
						flushSync(() => {
							if (index < catList.length - 1) {
								setIndex(index + 1);
							} else {
								setIndex(0);
							}
						});
						selectedRef.current.scrollIntoView({
							behavior: "smooth",
							block: "nearest",
							inline: "center",
						});
					}}
				>
					Next
				</button>
			</nav>
			<div style={{ overflowX: "auto", width: "500px" }}>
				<ul style={{ display: "flex", flexDirection: "row", listStyle: "none", padding: 0, margin: 0, gap: "8px" }}>
					{catList.map((cat, i) => (
						<li key={cat.id} ref={index === i ? selectedRef : null} style={{ flexShrink: 0 }}>
							<img className={index === i ? "active" : ""} src={cat.imageUrl} alt={"Cat #" + cat.id} />
						</li>
					))}
				</ul>
			</div>
		</div>
	);
}

const catCount = 10;
const catList = new Array(catCount);
for (let i = 0; i < catCount; i++) {
	const bucket = Math.floor(Math.random() * catCount) % 2;
	let imageUrl = "";
	switch (bucket) {
		case 0: {
			imageUrl = "https://placecats.com/neo/250/200";
			break;
		}
		case 1: {
			imageUrl = "https://placecats.com/millie/250/200";
			break;
		}
		case 2:
		default: {
			imageUrl = "https://placecats.com/bella/250/200";
			break;
		}
	}
	catList[i] = {
		id: i,
		imageUrl,
	};
}

export function FocusTheThird() {
	const inputRef = useRef(null);
	return (
		<div style={pageStyle}>
			<div style={boxStyle}>
				<h3>Focus the search field with separate components</h3>
				<nav>
					<SearchButton
						onClick={() => {
							inputRef.current.focus();
						}}
					/>
				</nav>
				<SearchInput ref={inputRef} />
			</div>
		</div>
	);
}
