import { useEffect, useState } from "react";
import OtherUser from "./OtherUser";
import { useSelector } from "react-redux";

const OtherUsers = () => {
  const { otherUsers, searchedUser } = useSelector((store) => store.user);
  const [displayedUsers, setDisplayedUsers] = useState(otherUsers || []);
  const [isFiltered, setIsFiltered] = useState(false);

  useEffect(() => {
    if (!searchedUser || searchedUser.trim() === "") {
      setDisplayedUsers(otherUsers || []);
      setIsFiltered(false);
      return;
    }
    const filteredUsers = otherUsers.filter(user => 
      user.username.toLowerCase().includes(searchedUser.toLowerCase())
    );
    
    if (filteredUsers.length > 0) {
      setDisplayedUsers(filteredUsers);
      setIsFiltered(true);
    } else {
      setDisplayedUsers(otherUsers || []);
      setIsFiltered(false);
    }
  }, [searchedUser, otherUsers]);

  const handleGoBack = () => {
    setDisplayedUsers(otherUsers || []);
    setIsFiltered(false);
  };

  if (!otherUsers || otherUsers.length === 0) return null;

  return (
    <div className="">
      {isFiltered ? (
        <h2 
          onClick={handleGoBack} 
          className="text-sm font-bold font-poppins my-2 text-pink-500 cursor-pointer hover:text-pink-600"
        >
          Go Back to All Users
        </h2>
      ) : (
        <h2 className="text-sm font-bold font-poppins my-2 text-purple-500">
          Other Users
        </h2>
      )}
      
      <hr className="w-[70%] mx-auto border border-purple-300" />
      
      <div className="h-90 overflow-scroll">
        {displayedUsers.length > 0 ? (
          displayedUsers.map((user) => (
            <OtherUser key={user?._id} user={user} />
          ))
        ) : (
          <p className="text-center text-gray-500 mt-4">
            No users found
          </p>
        )}
      </div>
    </div>
  );
};

export default OtherUsers;