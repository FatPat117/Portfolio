import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home";
import NotFoundPage from "./pages/NotFoundPage";
import PageLayout from "./pages/PageLayout";
import ProjectDetail from "./pages/ProjectDetail";
import Projects from "./pages/Projects";

const router = createBrowserRouter([
	{
		path: "/",
		element: <PageLayout />,
		children: [
			{ index: true, element: <Home /> },
			{ path: "projects", element: <Projects /> },
			{ path: "projects/:slug", element: <ProjectDetail /> },
			{ path: "*", element: <NotFoundPage /> },
		],
	},
]);

export default function App() {
	return <RouterProvider router={router} />;
}
