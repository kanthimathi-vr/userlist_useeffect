// src/App.jsx
import UserList from './components/UserList';

function App() {
  return (
    <div className="min-h-screen bg-green-100 flex flex-col items-center pt-10 px-4">
      <h1 className="text-3xl font-bold mb-6">User List</h1>
      <UserList />
    </div>
  );
}

export default App;
