import './ToogleSwitch.css';

function ToogleSwitch({ checked, onChange }) {
  return (
    <button
      type="button"
      className="theme-switch"
      role="switch"
      aria-checked={checked}
      aria-label={checked ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={() => onChange(!checked)}
    >
      <span className="theme-switch-thumb" aria-hidden="true">
        {checked ? '☾' : '☀'}
      </span>
    </button>
  );
}

export default ToogleSwitch;
