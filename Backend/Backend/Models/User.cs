using System;
using System.Collections.Generic;

namespace Backend.Models;

public partial class User
{
    public int Id { get; set; }

    public string Name { get; set; } = null!;

    public string Email { get; set; } = null!;

    public string? Phone { get; set; }

    public string Password { get; set; } = null!;

    public string? Class { get; set; }

    public DateTime? JoinDate { get; set; }

    public decimal? Salary { get; set; }

    public string Role { get; set; } = null!;

    public string? ProfileImage { get; set; }
}
