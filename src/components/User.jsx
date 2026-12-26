import { useState } from "react";

const User = () => {

    const [user, setUser] = useState(['Ali', 'Ahmed', 'Mustafa'])
    let [name, setName] = useState("")
    console.log(user);

    function AddUser() {
        setUser([name, ...user])
    }


    return (
        <div>
            <h2>Add User</h2>
            <div>
                <input type="text" placeholder="Enter User Name" value={name} onChange={(e) => setName(e.target.value)} />
                <button onClick={() => AddUser()}>Add</button>
            </div>

            {
                user.map((val, ind) => {
                    return (
                        <div key={ind}>
                            {
                                val.length > 6 ?

                                    <h3 style={{ backgroundColor: 'red', width: '200px', }}>Student Name : {val}</h3>
                                    :
                                    <h3 style={{ backgroundColor: 'green', width: '200px', }}>Student Name : {val}</h3>
                            }
                        </div>
                    )
                })
            }
        </div>
    )
}

export default User;