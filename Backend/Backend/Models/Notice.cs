using System;
using System.Collections.Generic;

namespace Backend.Models;

public partial class Notice
{
    public int Id { get; set; }

    public string Title { get; set; } = null!;

    public string Description { get; set; } = null!;

    public string? CreatedBy { get; set; }

    public DateTime? CreatedAt { get; set; }
}
