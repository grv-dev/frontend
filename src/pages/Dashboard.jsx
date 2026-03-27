import axios from "axios";
import { useEffect, useState } from "react";

export default function Dashboard() {
 const [data, setData] = useState("");

 useEffect(() => {
   const fetchData = async () => {
     const token = localStorage.getItem("token");

     const res = await axios.get(
       "http://localhost:5000/api/dashboard",
       {
         headers: { Authorization: token },
       }
     );

     setData(res.data.message);
   };

   fetchData();
 }, []);

 return <h2>{data}</h2>;
}
