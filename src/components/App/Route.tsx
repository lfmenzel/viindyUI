import { Route } from "react-router-dom";

export const RouteComponent = (path: string, children: React.ReactNode) => (
  <Route path={path} element={<>{children}</>} />
);
