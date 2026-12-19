import React from 'react';
import { SearchX } from 'lucide-react';

function TableEmptyState({ title = 'No records found', description = 'Try adjusting your search or filters.' }) {
  return (
    <div className="table-empty-state">
      <div className="table-empty-icon">
        <SearchX className="icon-md" />
      </div>
      <strong>{title}</strong>
      <p>{description}</p>
    </div>
  );
}

export default TableEmptyState;
