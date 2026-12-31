import './ProfileHeader.css';

function ProfileHeader({ name, profileImage }) {
    return (
        <header className="profile-header">
            <img src={profileImage} alt={`${name}'s profile`} className="profile-image" />
            <h1 className="profile-name">{name}</h1>
        </header>
    );
}

export default ProfileHeader;