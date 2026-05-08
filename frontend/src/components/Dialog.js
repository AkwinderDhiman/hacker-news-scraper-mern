import React, { useState , useEffect} from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

import toast, { Toaster } from 'react-hot-toast';

const AddNoteDialog = ({ open, onClose, onAddNote, data}) => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [loading, setLoading] = useState(false);
   const [noteData, setNoteData] = useState(null);

useEffect(() => {
        if (data) {
            setTitle(noteData?.note?.title);
            setContent(noteData?.note?.content);
            getNote(data);
        }
    }, [data]);

const getNote = async (id) => {
    try {
        const token = localStorage.getItem('token');
        const response = await fetch(`http://localhost:5000/notes/${id}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        setNoteData(await response.json());
        console.log('Fetched note:', noteData);
    } catch (err) {
        console.error('Error fetching notes:', err);
    }
};

    const handleAdd = async () => {
        if (!title.trim() || !content.trim()) {
            alert('Please fill in all fields');
            return;
        }

        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('http://localhost:5000/notes/create', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ title, content })
            });

            if (response.ok) {
                toast.success('Note added successfully');
                setTitle('');
                setContent('');
                onClose();
                if (onAddNote) onAddNote();
            }
        } catch (err) {
            console.error('Error adding note:', err);
            alert('Failed to add note');
        } finally {
            setLoading(false);
        }
    };


    const handleUpdate = async () => {      
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`http://localhost:5000/notes/update/${data}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ title, content })
            });

            if (response.ok) {
                toast.success('Note updated successfully!');
                setTitle('');
                setContent('');
                onClose();
                if (onAddNote) onAddNote();
            }
        } catch (err) {
            console.error('Error updating note:', err);
            alert('Failed to update note');
        } finally {
            setLoading(false);
        }
    };

    const handleClose = () => {
        setTitle('');
        setContent('');
        onClose();
    };

    return (
        <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
                <Toaster />
            <DialogTitle> {data ? 'Edit' : 'Add'} Note</DialogTitle>
            <DialogContent sx={{ pt: 2 }}>
                <TextField
                    fullWidth
                    label="Note Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter note title"
                    margin="normal"
                    variant="outlined"
                />
                <TextField
                    fullWidth
                    label="Note Content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Enter note content"
                    margin="normal"
                    variant="outlined"
                    multiline
                    rows={4}
                />
            </DialogContent>
            <DialogActions sx={{ p: 2 }}>
                <Button onClick={handleClose} color="inherit">
                    Cancel
                </Button>
                <Button 
                    onClick={data ? handleUpdate : handleAdd} 
                    variant="contained"
                    disabled={loading}
                    sx={{
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                    }}
                >
                    {loading ? 'Adding...' : data ? 'Update Note' : 'Add Note'}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default AddNoteDialog;