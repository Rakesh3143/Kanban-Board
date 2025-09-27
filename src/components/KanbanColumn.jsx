import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  IconButton,
  Button,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Chip,
} from '@mui/material';
import {
  MoreVert as MoreVertIcon,
  Add as AddIcon,
  Delete as DeleteIcon,
  Edit as EditIcon,
} from '@mui/icons-material';
import KanbanCard from './KanbanCard';
import DroppableColumn from './DroppableColumn';

const KanbanColumn = ({
  column,
  onAddCard,
  onUpdateCard,
  onDeleteCard,
  onDeleteColumn,
}) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [addCardDialog, setAddCardDialog] = useState(false);
  const [editColumnDialog, setEditColumnDialog] = useState(false);
  const [newCardTitle, setNewCardTitle] = useState('');
  const [newCardDescription, setNewCardDescription] = useState('');
  const [newCardPriority, setNewCardPriority] = useState('medium');
  const [editColumnTitle, setEditColumnTitle] = useState(column.title);

  const open = Boolean(anchorEl);

  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleDeleteColumn = () => {
    onDeleteColumn(column.id);
    handleMenuClose();
  };

  const handleEditColumn = () => {
    setEditColumnTitle(column.title);
    setEditColumnDialog(true);
    handleMenuClose();
  };

  const handleSaveColumnEdit = () => {
    if (editColumnTitle.trim()) {
      // Update column title logic would go here
      setEditColumnDialog(false);
    }
  };

  const handleAddCard = () => {
    if (newCardTitle.trim()) {
      const newCard = {
        id: Date.now().toString(),
        title: newCardTitle.trim(),
        description: newCardDescription.trim(),
        priority: newCardPriority,
        createdAt: new Date().toISOString(),
      };
      onAddCard(column.id, newCard);
      setNewCardTitle('');
      setNewCardDescription('');
      setNewCardPriority('medium');
      setAddCardDialog(false);
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'error';
      case 'medium':
        return 'warning';
      case 'low':
        return 'success';
      default:
        return 'default';
    }
  };

  return (
    <Box sx={{ minWidth: 320, maxWidth: 320 }}>
      <Card sx={{ 
        mb: 3,
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
      }}>
        <CardContent sx={{ pb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
            <Typography variant="h6" sx={{ 
              fontWeight: 600,
              color: '#1f2937',
              fontSize: '1.1rem',
            }}>
              {column.title}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Chip
                label={column.cards.length}
                size="small"
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  fontWeight: 600,
                  fontSize: '0.75rem',
                }}
              />
              <IconButton 
                size="small" 
                onClick={handleMenuClick}
                sx={{
                  '&:hover': {
                    background: 'rgba(99, 102, 241, 0.1)',
                  },
                }}
              >
                <MoreVertIcon sx={{ color: '#6b7280' }} />
              </IconButton>
            </Box>
          </Box>
        </CardContent>
      </Card>

      <DroppableColumn columnId={column.id}>
        {column.cards.map((card, index) => (
          <KanbanCard
            key={card.id}
            card={card}
            index={index}
            onUpdate={onUpdateCard}
            onDelete={onDeleteCard}
            columnId={column.id}
          />
        ))}
        <Button
          startIcon={<AddIcon />}
          onClick={() => setAddCardDialog(true)}
          sx={{
            mt: 2,
            width: '100%',
            justifyContent: 'flex-start',
            color: 'rgba(255,255,255,0.8)',
            background: 'rgba(255,255,255,0.1)',
            border: '1px dashed rgba(255,255,255,0.3)',
            borderRadius: 2,
            py: 1.5,
            '&:hover': {
              background: 'rgba(255,255,255,0.2)',
              color: 'white',
              transform: 'translateY(-2px)',
            },
          }}
        >
          Add a card
        </Button>
      </DroppableColumn>

      {/* Column Menu */}
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleMenuClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        <MenuItem onClick={handleEditColumn}>
          <EditIcon sx={{ mr: 1 }} fontSize="small" />
          Edit Column
        </MenuItem>
        <MenuItem onClick={handleDeleteColumn} sx={{ color: 'error.main' }}>
          <DeleteIcon sx={{ mr: 1 }} fontSize="small" />
          Delete Column
        </MenuItem>
      </Menu>

      {/* Add Card Dialog */}
      <Dialog
        open={addCardDialog}
        onClose={() => setAddCardDialog(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Add New Card</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Card Title"
            fullWidth
            variant="outlined"
            value={newCardTitle}
            onChange={(e) => setNewCardTitle(e.target.value)}
            sx={{ mb: 2 }}
          />
          <TextField
            margin="dense"
            label="Description"
            fullWidth
            multiline
            rows={3}
            variant="outlined"
            value={newCardDescription}
            onChange={(e) => setNewCardDescription(e.target.value)}
            sx={{ mb: 2 }}
          />
          <TextField
            margin="dense"
            label="Priority"
            fullWidth
            select
            variant="outlined"
            value={newCardPriority}
            onChange={(e) => setNewCardPriority(e.target.value)}
            SelectProps={{
              native: true,
            }}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </TextField>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAddCardDialog(false)}>Cancel</Button>
          <Button onClick={handleAddCard} variant="contained">
            Add Card
          </Button>
        </DialogActions>
      </Dialog>

      {/* Edit Column Dialog */}
      <Dialog
        open={editColumnDialog}
        onClose={() => setEditColumnDialog(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Edit Column</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Column Title"
            fullWidth
            variant="outlined"
            value={editColumnTitle}
            onChange={(e) => setEditColumnTitle(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditColumnDialog(false)}>Cancel</Button>
          <Button onClick={handleSaveColumnEdit} variant="contained">
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default KanbanColumn;
