import { NavLink } from "react-router-dom";

function Sidebar({routes}) {
  return (
    <div className="flex flex-col h-screen bg-gray-100 w-64">
      <div className="flex items-center justify-between p-4 bg-white shadow-md">
        <div className="flex items-center">
          <div className="w-8 h-8 rounded-full bg-gray-300 mr-4" />
          <h1 className="text-lg font-bold">Star Events</h1>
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
