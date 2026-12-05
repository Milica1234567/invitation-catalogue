import { Navigate, Route, Routes } from "react-router-dom";
import Invitation10 from "./invitations/invitation10/Invitation10";

const invitation10Path = "/invitation-catalogue/invitation10";

function App() {
  return (
    <Routes>
      <Route path={invitation10Path} element={<Invitation10 />} />
      <Route path="*" element={<Navigate to={invitation10Path} replace />} />
    </Routes>
  );
}

export default App;
