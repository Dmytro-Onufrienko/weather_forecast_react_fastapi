import { BrowserRouter } from "react-router-dom";
import { ConfigProvider } from "antd";
import { FC } from "react";
import MainRouter from "./MainRouter";
import { Provider } from "react-redux";
import { store } from "./store";
import UserMiddleware from "./modules/user/middlewares/UserMiddleware";

const App: FC = () => {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      {/* One place for the brand colour and type, instead of overriding antd's
          hashed class names from index.css. */}
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: "#ffa600",
            colorLink: "#ffa600",
            borderRadius: 10,
            fontFamily: "'IBM Plex Sans', -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: 15,
          },
        }}
      >
      <Provider store={store}>
        <UserMiddleware>
          <MainRouter />
        </UserMiddleware>
      </Provider>
      </ConfigProvider>
    </BrowserRouter>
  );
};

export default App;
