import './LabelTags.css';

function LabelTags({ label, color = '#FF4245', variant = 'soft' }) {
  return (
    <span className={`label-tag label-tag--${variant}`} style={{ '--tag-color': color }}>
      {label}
    </span>
  );
}

export default LabelTags;
