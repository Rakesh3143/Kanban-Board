import React from 'react';
import { Box } from '@mui/material';
import { useDroppable } from '@dnd-kit/core';

const DroppableColumn = ({ columnId, children }) => {
  const { isOver, setNodeRef } = useDroppable({
    id: columnId,
  });

  return (
    <Box
      ref={setNodeRef}
      sx={{
        minHeight: 200,
        background: isOver 
          ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)'
          : 'transparent',
        borderRadius: 3,
        p: 2,
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        border: isOver ? '2px dashed rgba(99, 102, 241, 0.5)' : '2px dashed transparent',
      }}
    >
      {children}
    </Box>
  );
};

export default DroppableColumn;
