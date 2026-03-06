using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using NotesApi.Data;
using NotesApi.Models;

namespace NotesApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class NotesController : ControllerBase
{
    private readonly AppDbContext _db;
    private readonly ILogger<NotesController> _logger;

    public NotesController(AppDbContext db, ILogger<NotesController> logger)
    {
        _db = db;
        _logger = logger;
    }

    // GET /api/notes  — optionally filter by ?search=
    [HttpGet]
    public async Task<IActionResult> GetAll([FromQuery] string? search)
    {
        var query = _db.Notes.AsQueryable();

        if (!string.IsNullOrWhiteSpace(search))
        {
            var lower = search.ToLower();
            query = query.Where(n =>
                n.Title.ToLower().Contains(lower) ||
                n.Content.ToLower().Contains(lower));
        }

        var notes = await query
            .OrderByDescending(n => n.UpdatedAt)
            .ToListAsync();

        return Ok(notes);
    }

    // GET /api/notes/{id}
    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetById(int id)
    {
        var note = await _db.Notes.FindAsync(id);
        return note is null ? NotFound(new { message = $"Note {id} not found" }) : Ok(note);
    }

    // POST /api/notes
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateNoteDto dto)
    {
        if (!ModelState.IsValid) return BadRequest(ModelState);

        var note = new Note
        {
            Title   = dto.Title,
            Content = dto.Content,
            Color   = dto.Color,
        };

        _db.Notes.Add(note);
        await _db.SaveChangesAsync();

        _logger.LogInformation("Created note {Id}: {Title}", note.Id, note.Title);
        return CreatedAtAction(nameof(GetById), new { id = note.Id }, note);
    }

    // PUT /api/notes/{id}
    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, [FromBody] UpdateNoteDto dto)
    {
        var note = await _db.Notes.FindAsync(id);
        if (note is null) return NotFound(new { message = $"Note {id} not found" });

        if (dto.Title   is not null) note.Title   = dto.Title;
        if (dto.Content is not null) note.Content = dto.Content;
        if (dto.Color   is not null) note.Color   = dto.Color;
        note.UpdatedAt = DateTime.UtcNow;

        await _db.SaveChangesAsync();
        return Ok(note);
    }

    // DELETE /api/notes/{id}
    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var note = await _db.Notes.FindAsync(id);
        if (note is null) return NotFound(new { message = $"Note {id} not found" });

        _db.Notes.Remove(note);
        await _db.SaveChangesAsync();

        _logger.LogInformation("Deleted note {Id}", id);
        return NoContent();
    }
}
