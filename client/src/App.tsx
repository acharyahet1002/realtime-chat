import { BrowserRouter, Route, Routes } from "react-router-dom";

import Login from "@pages/Login";
import Register from "@pages/Register";
import Chat from "@pages/Chat";
import ForgetPassword from "@pages/ForgetPassword";
import CheckYourEmail from "@pages/CheckYourEmail";
import ResetPassword from "@pages/ResetPassword";
import VerificationSuccess from "@pages/VerificationSuccess";
import VerificationFailed from "@pages/VerificationFailed";
import VerifyEmail from "@pages/VerifyEmail";

import CustomDialog from "@components/CustomDialog";
import CustomToast from "@components/CustomToast";
import GuardLayout from "@components/GuardLayout";

const BASE_PATH = "";

export default function App() {
  const routesArray = [
    { path: `${BASE_PATH}/`, element: <Login /> },
    { path: `${BASE_PATH}/register`, element: <Register /> },
    { path: `${BASE_PATH}/forget-password`, element: <ForgetPassword /> },
    { path: `${BASE_PATH}/reset-password`, element: <ResetPassword /> },
    { path: `${BASE_PATH}/verify-email`, element: <VerifyEmail /> },
    {
      path: `${BASE_PATH}/verification-success`,
      element: <VerificationSuccess />
    },
    {
      path: `${BASE_PATH}/verification-failed`,
      element: <VerificationFailed />
    },
    { path: `${BASE_PATH}/check-email`, element: <CheckYourEmail /> }
  ];
  const protectedRoutesArray = [
    { path: `${BASE_PATH}/chat`, element: <Chat /> }
  ];
  return (
    <>
      <CustomDialog />
      <CustomToast />
      <BrowserRouter>
        <Routes>
          {routesArray.map((item) => {
            return (
              <Route path={item.path} element={item.element} key={item.path} />
            );
          })}
          <Route element={<GuardLayout />}>
            {protectedRoutesArray.map((item) => {
              return (
                <Route
                  key={item.path}
                  path={item.path}
                  element={item.element}
                />
              );
            })}
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}
