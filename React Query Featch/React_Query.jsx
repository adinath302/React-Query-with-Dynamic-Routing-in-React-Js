import { useQuery } from "@tanstack/react-query";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { NavLink, Route, Routes } from "react-router-dom";
import Userdetails from "./Userdetails";
import anime from '../../assets/anime.gif'

// const queryClient = new QueryClient();  

const React_Query = () => {
    const { data, isLoading, isError, refetch } = useQuery({  // data fetching using react query
        queryKey: ['users'],  
        queryFn: () =>
            fetch('https://jsonplaceholder.typicode.com/users').then(res => res.json())
    })

    console.log(data);

    if (isLoading) return <img src={anime} alt="anime" />
    if (isError) return <h2>Error...</h2>

    return (
        <div>
            <h2>👥 Users</h2>
            <ul>
                {data.map(user => (
                    <li key={user.id} className="cursor-pointer">
                        <NavLink to={`/user/${user.id}`}>
                            {user.name}({user.email})
                        </NavLink>
                    </li>
                ))
                }
            </ul>
            <button onClick={refetch}>Refeth</button>
            <Routes>
                <Route path='/user/:userId' element={<Userdetails />} />
            </Routes>
        </div>
    )
}

export default React_Query;

// export default function App() {
//     return (
//         <QueryClientProvider client={queryClient}>
//             <Users />
//         </QueryClientProvider>
//     );
// }
