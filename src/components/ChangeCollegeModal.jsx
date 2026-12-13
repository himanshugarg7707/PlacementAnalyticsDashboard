// Contributor: Alankrit Narang - Change College Modal
import { useEffect, useRef, useState } from 'react';
import { colleges } from '../data/colleges';
import './ChangeCollegeModal.css';

export default function ChangeCollegeModal({ college, onChange, onClose }) {
  const dialogRef = useRef(null);
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState(college.id);

  const matchingColleges = colleges.filter((option) =>
    `${option.shortName} ${option.name}`.toLowerCase().includes(search.trim().toLowerCase())
  );
  const hasSelection = matchingColleges.some((option) => option.id === selectedId);

  useEffect(() => {
    const dialog = dialogRef.current;
    const opener = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="college-picker"
      aria-labelledby="college-picker-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <form onSubmit={(event) => {
        event.preventDefault();
        if (hasSelection) onChange(selectedId);
      }}>
        <h2 id="college-picker-title">Change college</h2>
        <label className="college-search">
          Search colleges
          <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} />
        </label>
        <fieldset>
          <legend>Select a campus</legend>
          {matchingColleges.length === 0 && <p role="status">No colleges match your search.</p>}
          {matchingColleges.map((option) => (
            <label className="college-option" key={option.id}>
              <input
                type="radio"
                name="college"
                value={option.id}
                checked={selectedId === option.id}
                onChange={() => setSelectedId(option.id)}
              />
              <span>
                <strong>{option.shortName}</strong>
                <small>{option.placement ? option.placement.session + ' placement records' : 'Published placement sources'}</small>
              </span>
            </label>
          ))}
        </fieldset>
        <div className="college-picker-actions">
          <button type="button" onClick={onClose}>Cancel</button>
          <button type="submit" disabled={!hasSelection}>Switch college</button>
        </div>
      </form>
    </dialog>
  );
}
