using System;
using System.Collections.Generic;

namespace Backend.Models;

public partial class Complaint
{
    public int Id { get; set; }

    public string Description { get; set; } = null!;

    public string UserName { get; set; } = null!;

    public int UserId { get; set; }

    public DateTime? CreatedAt { get; set; }

    public string? State { get; set; }
}
