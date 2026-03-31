using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace Backend.Models;

public partial class Schedule
{
    public int Id { get; set; }

    public string Day { get; set; } = null!;

    public TimeOnly StartTime { get; set; }

    public TimeOnly EndTime { get; set; }

    public int TeacherId { get; set; }

    public string TeacherName { get; set; } = null!;

    public string Subject { get; set; } = null!;

    public string? Std { get; set; }

    public string? Section { get; set; }
}
