import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";

function Sidebar({ routes }) {
  const auth = useSelector((state) => state.auth);

  return (
    <div className="flex flex-col h-screen bg-gray-100 w-64 overflow-y-scroll mt-[75px]">
      <div className="flex items-center justify-between p-4 bg-white shadow-md">
        <div className="flex items-center">
          <div className="w-8 h-8 rounded-full bg-gray-300 mr-4 overflow-hidden">
            <img
              src={
                auth.user.profile ||
                `https://api.dicebear.com/5.x/initials/svg?seed=${auth.user.userDetail.first_name} ${auth.user.userDetail.last_name}`
              }
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
          <h1 className="text-lg font-bold">
            {auth.user.userDetail.first_name}
          </h1>
        </div>
      </div>
      <div className="flex flex-col py-4">
        {routes?.map((route) => (
          <div key={route.path} className="py-1 hover:bg-gray-200">
            <NavLink
              to={route.path}
              className={({ isActive }) =>
                isActive
                  ? "flex w-full justify-center bg-orange-500 text-white py-2"
                  : "flex w-full justify-center text-gray-600 hover:text-gray-800 py-2"
              }
            >
              {route.name}
            </NavLink>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Sidebar;
