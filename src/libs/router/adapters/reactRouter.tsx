import {
  HashRouter,
  Link,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from "react-router";

import type {
  LinkProps,
  RedirectProps,
  RouterProps,
} from "~/libs/router/types";

export const HashRouterRoot = ({ children }: RouterProps) => {
  return <HashRouter>{children}</HashRouter>;
};

export const RouterRoutes = Routes;

export const RouterRoute = Route;

export const RouterLink = ({ to, className, children }: LinkProps) => {
  return (
    <Link className={className} to={to}>
      {children}
    </Link>
  );
};

export const RouterRedirect = ({ to }: RedirectProps) => {
  return <Navigate to={to} replace />;
};

export const useRouterNavigate = () => {
  const navigate = useNavigate();

  return (path: string) => {
    void navigate(path);
  };
};

export const useLocationPath = () => useLocation().pathname;

export const useRouterParam = (name: string) => useParams()[name] ?? null;
