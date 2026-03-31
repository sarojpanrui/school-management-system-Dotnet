using Backend.Interfaces;
using Backend.Models;
using Backend.Services;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();

builder.Services.AddDbContext<SchoolManagementSystemContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("dbcs"))
);



builder.Services.AddScoped<IAuthServices ,AuthService>();
builder.Services.AddScoped<UserServices>();
builder.Services.AddScoped<NoticeServices>();
builder.Services.AddScoped<ComplaintServices>();
builder.Services.AddScoped<CloudinaryService>();
builder.Services.AddScoped<ScheduleServices>();




builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp", policy =>
    {
        policy.WithOrigins("http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod();

    });
});

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseCors("AllowReactApp");

app.UseAuthorization();

app.MapControllers();

app.Run();
