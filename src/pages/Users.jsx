import axios from "axios";
import { useState, useEffect } from "react";

function Users() {
    // Par convention, on nomme les variables d'état en minuscules (ex: users, setUsers)
    const [users, setUsers] = useState([]); 

    useEffect(() => {
        axios
            .get("https://jsonplaceholder.typicode.com/users")
            .then((res) => setUsers(res.data))
    }, []); 

    return (
        <div>
            {users.map(user => {
                return (
                    <div key={user.id}>
                        <h3>nom: {user.name} ({user.username})</h3> 
                        <p>email: {user.email}</p>
                        <p>ville: {user.address.city}</p>
                    </div>
                )
            })}
        </div> 
    );
}

export default Users;