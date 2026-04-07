export default function UserList({ users, onSelect }) {
  return (
    <ul>
      {users.map((user) => (
        <li key={user.id} onClick={() => onSelect(user)}>
          {user.name} - {user.email}
        </li>
      ))}
    </ul>
  );
}
