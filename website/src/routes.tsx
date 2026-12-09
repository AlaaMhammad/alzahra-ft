import { createBrowserRouter } from "react-router";
import { LandingPage } from "./pages/LandingPage";
import { AppContainer } from "./pages/AppContainer";
import { BlogPage } from "./pages/BlogPage";
import { BlogPost } from "./pages/BlogPost";
import { DownloadPage } from "./pages/DownloadPage";
import { ContactPage } from "./pages/ContactPage";

export const router = ((routes: any, opts: any = {}) => createBrowserRouter(routes, { basename: import.meta.env.BASE_URL, ...opts }))([
  {
    path: "/",
    element: <LandingPage />,
  },
  {
    path: "/app",
    element: <AppContainer />,
  },
  {
    path: "/blog",
    element: <BlogPage />,
  },
  {
    path: "/blog/:slug",
    element: <BlogPost />,
  },
  {
    path: "/download",
    element: <DownloadPage />,
  },
  {
    path: "/contact",
    element: <ContactPage />,
  },
]);
