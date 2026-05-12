package com.smartnotes.backend.service;

import com.smartnotes.backend.model.Category;
import com.smartnotes.backend.model.Note;
import com.smartnotes.backend.model.NoteRequest;
import com.smartnotes.backend.repository.CategoryRepository;
import com.smartnotes.backend.repository.NoteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Service
public class NoteService {

    @Autowired
    private NoteRepository noteRepository;

    @Autowired
    private CategoryRepository categoryRepository;

    public List<Note> getAll() {
        return noteRepository.findAll();
    }

    public List<Note> getByStatus(boolean archived) {
        return noteRepository.findByArchived(archived);
    }

    public Note getById(Long id) {
        return noteRepository.findById(id).orElse(null);
    }

    public void delete(Long id) {
        noteRepository.deleteById(id);
    }

    public Note saveWithCategories(NoteRequest request) {
        Note note = new Note();
        note.setTitle(request.getTitle());
        note.setContent(request.getContent());

        if (request.getCategoryIds() != null && !request.getCategoryIds().isEmpty()) {
            List<Category> categories = categoryRepository.findAllById(request.getCategoryIds());
            note.setCategories(new HashSet<>(categories));
        }

        return noteRepository.save(note);
    }

    public Note updateWithCategories(Long id, NoteRequest request) {
        Note existingNote = getById(id);
        if (existingNote != null) {
            existingNote.setTitle(request.getTitle());
            existingNote.setContent(request.getContent());

            if (request.getCategoryIds() != null) {
                List<Category> categories = categoryRepository.findAllById(request.getCategoryIds());
                existingNote.setCategories(new HashSet<>(categories));
            } else {
                existingNote.setCategories(new HashSet<>());
            }
            return noteRepository.save(existingNote);
        }
        return null;
    }

    public Note save(Note note) {
        return noteRepository.save(note);
    }
}
