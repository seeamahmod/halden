import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";

const Product = lazy(() => import("./pages/Product"));
const Pricing = lazy(() => import("./pages/Pricing"));
const JournalIndex = lazy(() => import("./pages/Journal").then((m) => ({ default: m.JournalIndex })));
const ArticlePage = lazy(() => import("./pages/Journal").then((m) => ({ default: m.ArticlePage })));
const About = lazy(() => import("./pages/Company").then((m) => ({ default: m.About })));
const Careers = lazy(() => import("./pages/Company").then((m) => ({ default: m.Careers })));
const Press = lazy(() => import("./pages/Company").then((m) => ({ default: m.Press })));
const SecurityPage = lazy(() => import("./pages/Company").then((m) => ({ default: m.SecurityPage })));
const Contact = lazy(() => import("./pages/Company").then((m) => ({ default: m.Contact })));
const Help = lazy(() => import("./pages/Resources").then((m) => ({ default: m.Help })));
const DayRateCalculator = lazy(() => import("./pages/Resources").then((m) => ({ default: m.DayRateCalculator })));
const Legal = lazy(() => import("./pages/Resources").then((m) => ({ default: m.Legal })));
const NotFound = lazy(() => import("./pages/Resources").then((m) => ({ default: m.NotFound })));
const Login = lazy(() => import("./pages/Auth").then((m) => ({ default: m.Login })));
const Signup = lazy(() => import("./pages/Auth").then((m) => ({ default: m.Signup })));

const page = (el: React.ReactNode) => <Suspense fallback={<div className="min-h-[70vh] bg-cream" />}>{el}</Suspense>;

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      ...["business-account", "invoicing", "tax-pots", "tap-to-pay", "switch"].map((p) => ({ path: `/${p}`, element: page(<Product />) })),
      { path: "/pricing", element: page(<Pricing />) },
      { path: "/journal", element: page(<JournalIndex />) },
      { path: "/journal/:slug", element: page(<ArticlePage />) },
      { path: "/about", element: page(<About />) },
      { path: "/careers", element: page(<Careers />) },
      { path: "/press", element: page(<Press />) },
      { path: "/security", element: page(<SecurityPage />) },
      { path: "/contact", element: page(<Contact />) },
      { path: "/help", element: page(<Help />) },
      { path: "/day-rate-calculator", element: page(<DayRateCalculator />) },
      { path: "/legal/:doc", element: page(<Legal />) },
      { path: "/login", element: page(<Login />) },
      { path: "/signup", element: page(<Signup />) },
      { path: "*", element: page(<NotFound />) },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
