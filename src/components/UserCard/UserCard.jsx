import "./UserCard.css";

function UserCard({ user }) {
  return (
    <div className="user-card">
      <img className="user-card__image" src={user.image} alt="" />

      <div className="user-card__info">
        <h3 className="user-card__name">
          {user.firstName} {user.lastName}
        </h3>
        <p className="user-card__text">{user.email}</p>
        <p className="user-card__text">Age: {user.age}</p>
        <p className="user-card__text">ID: {user.id}</p>
      </div>
    </div>
  );
}

export default UserCard;