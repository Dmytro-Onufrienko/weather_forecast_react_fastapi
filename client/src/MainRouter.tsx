import { Route, Routes } from "react-router-dom";
import { FC } from "react";
import { pages, components } from "./modules";
import AuthProvider from "./modules/auth/providers/AuthProvider";
import NoAuthProvider from "./modules/auth/providers/NoAuthProvider";
import { IPage } from "./modules/common/interfaces/IPages";

const MainRouter: FC = () => {
  const auth: JSX.Element[] = pages.auth.map((page: IPage) => (
    <Route key={page.path} path={page.path} element={
      <AuthProvider>
        <page.component />
      </AuthProvider>}
    />
  ));

  const noAuth: JSX.Element[] = pages.noAuth.map((page: IPage) => (
    <Route key={page.path} path={page.path} element={
      <NoAuthProvider>
        <page.component />
      </NoAuthProvider>}
    />
  ));

  const allAllowed: JSX.Element[] = pages.allAllowed.map((page: IPage) => (
    <Route key={page.path} path={page.path} element={<page.component />} />
  ));

  return (
    <Routes>
      <Route path={"/"} element={<components.Layout />}>
        {...auth}
        {...noAuth}
        {...allAllowed}
      </Route>
    </Routes>
  );
};

export default MainRouter;
