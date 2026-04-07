export default function UserDetails({ user }) {
  return (
    <div className="user-details">
      <h3>User Details</h3>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
      <p>Role: {user.role}</p>
      <p>Status: {user.status}</p>
      <p>Language: {user.language}</p>
    </div>
  );
}
