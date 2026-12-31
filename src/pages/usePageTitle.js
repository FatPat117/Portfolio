import { useEffect } from "react";

export default function usePageTitle(title) {
	useEffect(() => {
		document.title = title ? `${title} · Tan Phat` : "Tan Phat — Full-stack Developer";
	}, [title]);
}
