import './ConnectBody.css';

function ConnectBody( { connectInfo } ) {
    return (
        <ul className="connect-body">
            {connectInfo.map(({ type, value, link, logo }) => {
                return (
                    <li className="connect-list-item" key={type}>
                        <a
                            className="connect-item"
                            href={link}
                            target="_blank"
                            rel="noreferrer"
                        >
                            {logo && <img className="connect-logo" src={logo} alt="" aria-hidden="true" />}
                            <span className="connect-text">
                                <span className="connect-label">{type}</span>
                                <span className="connect-value">({value})</span>
                            </span>
                            <svg className="connect-link-icon" viewBox="0 0 16 16" aria-hidden="true">
                                <path d="M9 2h5v5M14 2 7 9" />
                                <path d="M12 9v4a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h4" />
                            </svg>
                        </a>
                    </li>
                );
            })}
        </ul>
    );
}

export default ConnectBody;
