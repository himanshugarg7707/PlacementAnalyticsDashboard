import { collegeInfo } from './placementData';
import { campusPlacements } from './campusPlacements';

import { addDemoPlacement } from './demoPlacements';

const bombay = { id: 'iit-bombay', name: collegeInfo.name, shortName: collegeInfo.shortName, placement: collegeInfo };

export const colleges = [
  bombay,
  ...campusPlacements.map(addDemoPlacement).sort((a, b) => a.shortName.localeCompare(b.shortName)),
];

export function getCollege(id) {
  return colleges.find((college) => college.id === id) || bombay;
}
