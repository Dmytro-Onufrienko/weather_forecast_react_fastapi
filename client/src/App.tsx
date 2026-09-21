import { BrowserRouter } from "react-router-dom";
import { FC } from "react";
import MainRouter from "./MainRouter";
import { Provider } from "react-redux";
import { store } from "./store";
import UserMiddleware from "./modules/user/middlewares/UserMiddleware";

const App: FC = () => {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Provider store={store}>
        <UserMiddleware>
          <MainRouter />
        </UserMiddleware>
      </Provider>
    </BrowserRouter>
  );
};

export default App;
