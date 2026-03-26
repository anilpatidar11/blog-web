import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllUsers, deleteUser } from "../features/user/userSlice";

export default function AdminUsersPage() {
  const dispatch = useDispatch();
  const { users } = useSelector(state => state.users);

  useEffect(() => {
    dispatch(getAllUsers());
  }, []);

  return (
    <div className="card p-6">
      <h2 className="text-white mb-4">All Users</h2>

      <table className="w-full text-white">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map(user => (
            <tr key={user._id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>
                <button>Edit</button>
                <button onClick={() => dispatch(deleteUser(user._id))}>
                  Delete
                </button>
                <button>View</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}