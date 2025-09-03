import { Outlet } from "react-router-dom";
import SaidBar from "../SaidBar/SaidBar";
import "./MaterLayout-Style.css";

function MasterLayout() {
  return (
    <div className="container-fluid">
      <div className="row p-0">
        <div className="col-2 sidebar">
          <SaidBar />
        </div>
        <div className="col-10 col-sm-12 col-md-10 p-0  content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default MasterLayout;
