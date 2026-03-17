import { useState } from "react";
import API from "../../api/api";

const UserSearch = ({ onSelectUser }:any) => {

  const [query,setQuery] = useState("");
  const [users,setUsers] = useState([]);

  const searchUsers = async () => {

    if(!query) return;

    const res = await API.get(`/user/search?q=${query}`);
    setUsers(res.data);
  };
  

  return (
    <div>

      <input
        placeholder="Search users..."
        value={query}
        onChange={(e)=>setQuery(e.target.value)}
        className="border p-2 rounded"
      />

      <button onClick={searchUsers}>Search</button>

      <ul>

        {users.map((user:any)=>(
          <li
            key={user._id}
            onClick={()=>onSelectUser(user)}
            className="cursor-pointer p-2 hover:bg-gray-100"
          >
            {user.username}
          </li>
        ))}

      </ul>

    </div>
  );
};

export default UserSearch;