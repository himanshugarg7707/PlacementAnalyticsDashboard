import { collegeInfo } from '../../data/placementData';

export default function PlacementSource({ profile = false }) {
  return (
    <p className="placement-source">
      Source: bundled {collegeInfo.shortName} {collegeInfo.session} {profile ? 'recruiter profiles and placement records' : 'placement records'}.
      {' '}Last verified date unavailable.
    </p>
  );
}
