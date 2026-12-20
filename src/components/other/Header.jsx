import { useAuth } from "../../context/AuthProvider";

const Header = () => {
  const { currentUser, logout } = useAuth();

  return (
    <div className="flex items-end justify-between">
      <h1 className="text-2xl font-medium">
        Hello, <br />
        <span className="text-3xl font-semibold">{currentUser.name}</span>
      </h1>
      <button
        onClick={logout}
        className="bg-red-600 px-5 py-2 rounded-2xl text-lg font-medium active:scale-95"
      >
        Log Out
      </button>
    </div>
  );
};

export default Header;