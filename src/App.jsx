import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home";
import NotFoundPage from "./pages/NotFoundPage";
import PageLayout from "./pages/PageLayout";
import Projects from "./pages/Projects";

const router = createBrowserRouter([
	{
		path: "/",
		element: <PageLayout />,
		// Mount ScrollRestoration once the detail page and its anchors are ready.
		hydrateFallbackElement: <p role="status">Loading project…</p>,
		children: [
			{ index: true, element: <Home /> },
			{ path: "projects", element: <Projects /> },
			{
				path: "projects/:slug",
				lazy: async () => ({ Component: (await import("./pages/ProjectDetail")).default }),
			},
			{ path: "*", element: <NotFoundPage /> },
		],
	},
]);

export default function App() {
	return <RouterProvider router={router} />;
}
