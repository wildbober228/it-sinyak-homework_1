import {
  HashRouterRoot,
  RouterLink,
  RouterRedirect,
  RouterRoute,
  RouterRoutes,
  useLocationPath,
  useRouterNavigate,
  useRouterParam,
} from "./adapters/reactRouter";

export const Router = HashRouterRoot;

export const Routes = RouterRoutes;

export const Route = RouterRoute;

export const Link = RouterLink;

export const Redirect = RouterRedirect;

export const useNavigate = useRouterNavigate;

export const useCurrentPath = useLocationPath;

export const useRouteParam = useRouterParam;
