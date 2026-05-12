package com.smartnotes.backend.model;

import java.util.List;
import lombok.Data;

@Data
public class NoteRequest {
    private String title;
    private String content;
    private List<Long> categoryIds;
}
