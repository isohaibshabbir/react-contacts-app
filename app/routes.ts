import { type RouteConfig, index } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  { path: "about", file: "routes/about.jsx" },
  { path: "add-contact", file: "routes/form.jsx" },
] satisfies RouteConfig;