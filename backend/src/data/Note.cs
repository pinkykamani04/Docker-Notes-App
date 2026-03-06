namespace NotesApi.Models;

public class Note
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Content { get; set; } = string.Empty;
    public string Color { get; set; } = "#ffffff";
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
}

// DTO for creating a note (no Id / timestamps from client)
public class CreateNoteDto
{
    public string Title { get; set; } = string.Empty;
    public string Content { get; set; } = string.Empty;
    public string Color { get; set; } = "#ffffff";
}

// DTO for updating a note
public class UpdateNoteDto
{
    public string? Title { get; set; }
    public string? Content { get; set; }
    public string? Color { get; set; }
}
