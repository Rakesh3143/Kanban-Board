import { useState } from 'react';

const useKanban = () => {
  const [columns, setColumns] = useState([
    {
      id: 'todo',
      title: 'To Do',
      cards: [
        {
          id: '1',
          title: 'Design new landing page',
          description: 'Create a modern and responsive landing page design for the new product launch',
          priority: 'high',
          createdAt: '2024-01-15T10:00:00Z',
        },
        {
          id: '2',
          title: 'Update documentation',
          description: 'Review and update the API documentation with the latest changes',
          priority: 'medium',
          createdAt: '2024-01-16T14:30:00Z',
        },
      ],
    },
    {
      id: 'in-progress',
      title: 'In Progress',
      cards: [
        {
          id: '3',
          title: 'Implement user authentication',
          description: 'Add JWT-based authentication system with login and registration',
          priority: 'high',
          createdAt: '2024-01-14T09:15:00Z',
        },
      ],
    },
    {
      id: 'review',
      title: 'Review',
      cards: [
        {
          id: '4',
          title: 'Code review for payment module',
          description: 'Review the payment integration code for security and best practices',
          priority: 'medium',
          createdAt: '2024-01-13T16:45:00Z',
        },
        {
          id: '5',
          title: 'Test user onboarding flow',
          description: 'Test the complete user onboarding process and identify any issues',
          priority: 'low',
          createdAt: '2024-01-12T11:20:00Z',
        },
      ],
    },
    {
      id: 'done',
      title: 'Done',
      cards: [
        {
          id: '6',
          title: 'Setup CI/CD pipeline',
          description: 'Configure automated testing and deployment pipeline',
          priority: 'high',
          createdAt: '2024-01-10T08:30:00Z',
        },
        {
          id: '7',
          title: 'Database migration',
          description: 'Migrate existing data to the new database schema',
          priority: 'medium',
          createdAt: '2024-01-11T13:15:00Z',
        },
      ],
    },
  ]);

  const addColumn = (title) => {
    const newColumn = {
      id: `column-${Date.now()}`,
      title,
      cards: [],
    };
    setColumns([...columns, newColumn]);
  };

  const deleteColumn = (columnId) => {
    setColumns(columns.filter(column => column.id !== columnId));
  };

  const addCard = (columnId, card) => {
    setColumns(columns.map(column => {
      if (column.id === columnId) {
        return {
          ...column,
          cards: [...column.cards, card],
        };
      }
      return column;
    }));
  };

  const updateCard = (columnId, cardId, updatedCard) => {
    setColumns(columns.map(column => {
      if (column.id === columnId) {
        return {
          ...column,
          cards: column.cards.map(card =>
            card.id === cardId ? updatedCard : card
          ),
        };
      }
      return column;
    }));
  };

  const deleteCard = (columnId, cardId) => {
    setColumns(columns.map(column => {
      if (column.id === columnId) {
        return {
          ...column,
          cards: column.cards.filter(card => card.id !== cardId),
        };
      }
      return column;
    }));
  };

  const moveCard = (cardId, sourceColumnId, destinationColumnId) => {
    setColumns(columns.map(column => {
      if (column.id === sourceColumnId) {
        // Remove card from source column
        return {
          ...column,
          cards: column.cards.filter(card => card.id !== cardId),
        };
      } else if (column.id === destinationColumnId) {
        // Add card to destination column
        const card = columns
          .find(col => col.id === sourceColumnId)
          ?.cards.find(card => card.id === cardId);
        
        if (card) {
          return {
            ...column,
            cards: [...column.cards, card],
          };
        }
      }
      return column;
    }));
  };

  const reorderColumns = (startIndex, endIndex) => {
    const result = Array.from(columns);
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);
    setColumns(result);
  };

  return {
    columns,
    addColumn,
    deleteColumn,
    addCard,
    updateCard,
    deleteCard,
    moveCard,
    reorderColumns,
  };
};

export { useKanban };
