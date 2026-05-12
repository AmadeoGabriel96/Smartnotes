package com.smartnotes.backend.controller;

import com.smartnotes.backend.model.Note;
import com.smartnotes.backend.service.NoteService;
import com.smartnotes.backend.model.NoteRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;


import java.util.List;

@RestController
@RequestMapping("/api/notes")
@CrossOrigin(origins = "*")
public class NoteController {
    @Autowired
    private NoteService noteService;

    @GetMapping
    public List<Note> getAll(@RequestParam(required = false) Boolean archived) {
        if (archived != null) {
            return noteService.getByStatus(archived);
        }
        return noteService.getAll();
    }

    @PostMapping
    public Note create(@RequestBody NoteRequest noteRequest) {
        return noteService.saveWithCategories(noteRequest);
    }

    @PutMapping("/{id}")
    public Note update(@PathVariable Long id, @RequestBody NoteRequest noteRequest) {
        return noteService.updateWithCategories(id, noteRequest);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        noteService.delete(id);
    }

    @PatchMapping("/{id}/archive")
    public Note toggleArchive(@PathVariable Long id) {
        Note note = noteService.getById(id);
        if (note != null) {
            note.setArchived(!note.isArchived());
            return noteService.save(note);
        }
        return null;
    }
}
