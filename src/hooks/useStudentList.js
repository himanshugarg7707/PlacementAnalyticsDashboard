import { useState } from 'react';
import { getPortalList, savePortalValue } from '../services/portalStorage';

export default function useStudentList(account, listName) {
  const key = `placement_student_${listName}:${account}`;
  const [items, setItems] = useState(() => getPortalList(key));
  const [storageError, setStorageError] = useState(false);

  function saveItems(nextItems) {
    setItems(nextItems);
    setStorageError(!savePortalValue(key, nextItems));
  }

  return [items, saveItems, storageError];
}
