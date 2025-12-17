const express = require('express');
const router = express.Router();
const Notes = require('../Models/Notes')
var userdetails = require('../middleware/getuser')
const { body, query, validationResult } = require('express-validator');




//Route 1 : Fetch the notes of User using GET method "/api/notes/fetchnotes" 
router.get('/fetchnotes', userdetails, async (req, res) => {

    try {
        const note = await Notes.find({ user: req.user.id });
        res.send(note)

    } catch (errorr) {
        console.error(errorr.message);
        res.status(500).send("Some error occured.");
    }

})


//Route 2 - Allow user to add Notes
router.post('/addnote', userdetails, [
    body('title', 'Cannot left empty').isLength({ min: 1 }),
    body('description', 'Cannot left empty').isLength({ min: 5 }),

], async (req, res) => {
    const result = validationResult(req);
    if (!result.isEmpty()) {
        return res.status(400).json({ result: result.array() });
    }

    try {
        const { title, description, tag } = req.body;
        const note = new Notes({
            title, description, tag, user: req.user.id
        })
        const savedNote = await note.save()
        res.json(savedNote);
    } catch (errorr) {
        console.error(errorr.message);
        res.status(500).send("Some error occured." + errorr.message);
    }
})



//Route 3 - Allow user to update existion notes using PUT method 
router.put('/updatenote/:id', userdetails, [
    body('title', 'Cannot left empty').isLength({ min: 1 }),
    body('description', 'Cannot left empty').isLength({ min: 5 }),

], async (req, res) => {
    const result = validationResult(req);
    if (!result.isEmpty()) {
        return res.status(400).json({ result: result.array() });
    }

    try {
        const { title, description, tag } = req.body;

        //create a new note object
        const newNote = {};
        if (title) { newNote.title = title };
        if (description) { newNote.description = description };
        if (tag) { newNote.tag = tag };

        //find the id of note to be updated 
        let note = await Notes.findById(req.params.id);
        if (!note) { return res.status(404).send("Note Not Found.") }


        // check if its the same user accessing its own notes
        if (note.user.toString() !== req.user.id) {
            return res.status(401).send("Action not allowed.")
        }

        note = await Notes.findByIdAndUpdate(req.params.id, { $set: newNote }, { new: true })
        if(note){return res.send({msg: "Updated Successfully", note: note})}
    } catch (errorr) {
        console.error(errorr.message);
        res.status(500).send("Some error occured.");
    }

});

//Route 4 - Allow user to delete existion notes using DELETE method 
router.delete('/deletenote/:id', userdetails, async (req, res) => {
    const result = validationResult(req);
    if (!result.isEmpty()) {
        return res.status(400).json({ result: result.array() });
    }

    try {
        // const { title, description, tag } = req.body;

        //find the id of note to be updated 
        let note = await Notes.findById(req.params.id);
        if (!note) { return res.status(404).send("Note Not Found.") }


        // check if its the same user accessing its own notes
        if (note.user.toString() !== req.user.id) {
            return res.status(401).send("Action not allowed.")
        }

        note = await Notes.findByIdAndDelete(req.params.id)
        if(note){return res.json({msg: "Deleted Successfully", note: note})}

    } catch (errorr) {
        console.error(errorr.message);
        res.status(500).send("Some error occured." + errorr.message);
    }

});


module.exports = router;