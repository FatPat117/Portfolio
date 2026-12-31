import { ArrowLeft, ArrowRight, Expand, Maximize, X, ZoomIn } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import "./project-gallery.css";

function isPortrait(shot) {
	return shot.height > shot.width;
}

function GalleryImage({ shot, original = false, onError }) {
	const [status, setStatus] = useState("loading");
	if (status === "failed") {
		return <span role="status">{original ? "Image unavailable" : "Preview unavailable · Open full image"}</span>;
	}
	const { src, width, height } = original ? shot : shot.preview;
	return (
		<>
			{status === "loading" && <span className="image-loading" role="status">Loading image…</span>}
			<img src={src} width={width} height={height} alt={shot.alt} draggable="false"
				onLoad={() => setStatus("ready")}
				onError={() => {
					setStatus("failed");
					onError?.();
				}} />
		</>
	);
}

function SlideControls({ index, shots, move }) {
	return (
		<div className="slide-controls">
			<button className="icon-button" aria-label="Previous image" onClick={() => move(-1)}>
				<ArrowLeft size={18} />
			</button>
			<div aria-live="polite" aria-atomic="true">
				<span>{String(index + 1).padStart(2, "0")} / {String(shots.length).padStart(2, "0")}</span>
				<p>{shots[index].alt}</p>
			</div>
			<button className="icon-button" aria-label="Next image" onClick={() => move(1)}>
				<ArrowRight size={18} />
			</button>
		</div>
	);
}

// Native vertical scrolling stays available for long mobile screenshots.
function useSwipe(move) {
	const start = useRef(null);
	return {
		onTouchStart(event) {
			start.current = event.touches.length === 1 ? event.touches[0] : null;
		},
		onTouchCancel() {
			start.current = null;
		},
		onTouchEnd(event) {
			if (!start.current) return;
			const end = event.changedTouches[0];
			const dx = end.clientX - start.current.clientX;
			const dy = end.clientY - start.current.clientY;
			start.current = null;
			if (Math.abs(dx) > Math.max(45, Math.abs(dy))) move(dx < 0 ? 1 : -1);
		},
	};
}

function ViewerImage({ shot, mode, move, original }) {
	const drag = useRef(null);
	const viewport = useRef(null);
	useEffect(() => {
		viewport.current.scrollTo(0, 0);
		drag.current = null;
	}, [shot, mode]);
	const swipe = useSwipe(move);
	const zoomed = mode === "zoom";

	function startDrag(event) {
		if (!zoomed || event.pointerType !== "mouse" || event.button !== 0) return;
		const box = event.currentTarget;
		box.setPointerCapture(event.pointerId);
		drag.current = { x: box.scrollLeft + event.clientX, y: box.scrollTop + event.clientY };
	}

	function pan(event) {
		if (!drag.current || !event.currentTarget.hasPointerCapture(event.pointerId)) return;
		event.currentTarget.scrollTo(drag.current.x - event.clientX, drag.current.y - event.clientY);
	}

	return (
		<div ref={viewport} className={`viewer-image ${mode}`} data-portrait={isPortrait(shot)} tabIndex={0} role="group" aria-label="Image viewport"
			{...(!zoomed && swipe)} onPointerDown={startDrag} onPointerMove={pan}
			onLostPointerCapture={() => { drag.current = null; }}>
			<GalleryImage key={original ? shot.src : shot.preview.src} shot={shot} original={original} />
		</div>
	);
}

export default function ProjectGallery({ project }) {
	const { title, shots, shortcuts } = project;
	const [index, setIndex] = useState(0);
	const [viewing, setViewing] = useState(false);
	const [mode, setMode] = useState("fit");
	const [previewFailed, setPreviewFailed] = useState(false);
	const stage = useRef(null);
	const strip = useRef(null);
	const dialog = useRef(null);
	const current = shots[index];
	const portrait = isPortrait(current);
	const swipe = useSwipe(move);

	useEffect(() => {
		const row = strip.current;
		const thumb = row.children[index];
		row.scrollLeft = thumb.offsetLeft - (row.clientWidth - thumb.clientWidth) / 2;
		stage.current.scrollTop = 0;
	}, [index]);

	function select(next) {
		if (next === index) return;
		setPreviewFailed(false);
		setIndex(next);
		setMode(isPortrait(shots[next]) ? "read" : "fit");
	}

	function move(direction) {
		select((index + direction + shots.length) % shots.length);
	}

	function handleKeys(event) {
		if (event.altKey || event.metaKey || event.ctrlKey) return;
		if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
			event.preventDefault();
			const direction = event.key === "ArrowLeft" ? -1 : 1;
			const buttons = strip.current.children;
			const focused = Array.from(buttons).indexOf(event.target);
			if (focused < 0) return move(direction);

			const next = (focused + direction + shots.length) % shots.length;
			buttons[next].focus({ preventScroll: true });
			select(next);
		}
	}

	function openViewer() {
		setMode(portrait ? "read" : "fit");
		setViewing(true);
		dialog.current.showModal();
	}

	return (
		<div className="project-gallery" role="region" aria-label={`${title} gallery`}
			aria-roledescription="carousel" onKeyDown={handleKeys}>
			<div className="gallery-stage">
				<button className={portrait ? "slide-image portrait" : "slide-image"} ref={stage}
					aria-label={`Enlarge image · ${current.alt}`} aria-haspopup="dialog"
					onClick={openViewer} {...swipe}>
					<GalleryImage key={index} shot={current} onError={() => setPreviewFailed(true)} />
				</button>
				<span className="enlarge-icon" aria-hidden="true"><Expand size={17} /></span>
			</div>
			<SlideControls index={index} shots={shots} move={move} />
			<div className="slide-thumbs" ref={strip} role="group" aria-label="Choose an image">
				{shots.map((shot, i) => (
					<button key={shot.src} aria-label={shot.alt} aria-pressed={index === i}
						onClick={() => select(i)}>
						<span>{i + 1}</span>
						<img {...shot.thumbnail} alt="" onError={event => { event.currentTarget.hidden = true; }} />
					</button>
				))}
			</div>
			{shortcuts.length > 0 && (
				<div className="slide-shortcuts" role="group" aria-label="Jump to a view">
					{shortcuts.map(shortcut => (
						<button key={shortcut.label} aria-pressed={index === shortcut.index}
							onClick={() => select(shortcut.index)}>{shortcut.label}</button>
					))}
				</div>
			)}
			<dialog className="image-viewer" ref={dialog} aria-label={`${title} image viewer`}
				onClick={event => {
					if (event.target === event.currentTarget) dialog.current.close();
				}}
				onClose={() => {
					setViewing(false);
					stage.current.focus({ preventScroll: true });
				}}>
				<div className="viewer-toolbar">
					<strong>{title}</strong>
					<button className="pill" onClick={() => setMode(mode === "fit" ? "zoom" : "fit")}>
						{mode === "fit" ? <><ZoomIn size={17} /> Zoom in</> : <><Maximize size={16} /> Fit image</>}
					</button>
					<button className="icon-button" aria-label="Close viewer" onClick={() => dialog.current.close()}>
						<X size={20} />
					</button>
				</div>
				{viewing && <ViewerImage shot={current} mode={mode} move={move}
					original={mode === "zoom" || previewFailed} />}
				<SlideControls index={index} shots={shots} move={move} />
			</dialog>
		</div>
	);
}
