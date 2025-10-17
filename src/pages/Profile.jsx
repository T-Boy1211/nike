import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toast';

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState();
  const [firstName, lastName] = username.split("-")
  const {username} = useParams();

  useEffect(() => {
    const getProfile = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      toast.warn("Token not provided");
      setTimeout(() => {
        navigate("/signin")
      }, 3000);
    }
    await axios.get("http://localhost:1973/user/:username", {
      heeaders: {
        Authorization: `Bearer ${token}`
      }
    })
    .then((res) => {
      setUser(res.data)
    })
    .catch((error) => {
      return error;
    })
  };
  getProfile();
  });

  if (!user) navigate("/signin")

  return (
    <div className='bg-stone-950'>
      <strong>{firstName-lastName} {username}</strong>
      <p>{user.email}</p>
      <p>{user.password}</p>
    </div>
  )
}

export default Profile