import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("about", "routes/about/index.tsx"),
  route("countries", "routes/countries/index.tsx"),
  route("countries/:countryName", "routes/country/index.tsx"),
] satisfies RouteConfig;
