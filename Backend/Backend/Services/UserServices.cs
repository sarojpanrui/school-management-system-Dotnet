using Backend.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Text;

namespace Backend.Services
{
    public class UserServices
    {
        private readonly SchoolManagementSystemContext userContext;

        public UserServices( SchoolManagementSystemContext userContext)
        {
            this.userContext = userContext;
        }

        public async Task<ActionResult<List<User>>> GetAllUsers()
        {
            var users = userContext.Users.ToList();
            return users;
        }

        public async Task<ActionResult<User>> AddUser(User user)
        {
            var hashed_password= BCrypt.Net.BCrypt.HashPassword(user.Password);
            var newUser = new User
            {
                Name = user.Name,
                Email = user.Email,
                Phone=user.Phone,
                Password = hashed_password,
                Class=user.Class,
                JoinDate=user.JoinDate,
                Salary=user.Salary,
                Role = user.Role
            };

           await userContext.Users.AddAsync(newUser);
            
            await userContext.SaveChangesAsync();
            return user;
        }

        public async Task<ActionResult<User>> GetUserById(int id)
        {
            var user = await userContext.Users
                .FirstOrDefaultAsync(u => u.Id == id);

            if (user == null)
                return new NotFoundResult();

            return user;
        }

        public async Task<ActionResult<User>> DeleteUser(int id)
        {
            var user = await userContext.Users.FindAsync(id);
            if (user == null)
            {
                return null;
            }
            userContext.Users.Remove(user);
            await userContext.SaveChangesAsync();
            return user;
        }

        public async Task<ActionResult<User>> UpdateUser(int id, User user)
        {
            var finduser = await userContext.Users.FirstOrDefaultAsync(u => u.Id == id);

            if (finduser == null)
            {
                return null;
            }
            
            finduser.Name = user.Name;
            finduser.Email = user.Email;
            finduser.Phone = user.Phone;
            finduser.Class = user.Class;
            finduser.JoinDate = user.JoinDate;
            finduser.Salary = user.Salary;
            finduser.Role = user.Role;

            if (!string.IsNullOrEmpty(user.Password))
            {
                finduser.Password = BCrypt.Net.BCrypt.HashPassword(user.Password);
            }

            await userContext.SaveChangesAsync();

            return finduser;
        }
        public async Task<byte[]> ExportStudentsToCSV()
        {
            var students = await userContext.Users
                .Where(u => u.Role == "Student")
                .ToListAsync();

            var csv = new StringBuilder();

            // Header
            csv.AppendLine("Id,Name,Email,Phone,Class,JoinDate");

            foreach (var s in students)
            {
                csv.AppendLine(
                    $"{s.Id}," +
                    $"\"{s.Name}\"," +
                    $"\"{s.Email}\"," +
                    $"\"{s.Phone ?? ""}\"," +
                    $"\"{s.Class ?? ""}\"," +
                    $"{s.JoinDate?.ToString("yyyy-MM-dd")}"
                );
            }

            return Encoding.UTF8.GetBytes(csv.ToString());
        }

        public async Task<byte[]> ExportTeachersToCSV()
        {
            var teachers = await userContext.Users
                .Where(u => u.Role == "Teacher")
                .ToListAsync();

            var csv = new StringBuilder();

            // Header
            csv.AppendLine("Id,Name,Email,Phone,Salary,JoinDate");

            foreach (var t in teachers)
            {
                csv.AppendLine(
                    $"{t.Id}," +
                    $"\"{t.Name}\"," +
                    $"\"{t.Email}\"," +
                    $"\"{t.Phone ?? ""}\"," +
                    $"{t.Salary}," +
                    $"{t.JoinDate?.ToString("yyyy-MM-dd")}"
                );
            }

            return Encoding.UTF8.GetBytes(csv.ToString());
        }

        
        public async Task<ActionResult<string>> updatePassword(int id,string newpass)
        {
            var user = await userContext.Users.FindAsync(id);
            var hashed_password = BCrypt.Net.BCrypt.HashPassword(newpass);
            user.Password = hashed_password;
            userContext.SaveChangesAsync();
            return ("Password update successfully");
        }

       
        public async Task<ActionResult<String>> UpdateProfileImage(int id, string imageUrl)
        {
            var user = await userContext.Users.FindAsync(id);
            if (user == null) return null;

            user.ProfileImage = imageUrl;
            await userContext.SaveChangesAsync();

            return ("profile photo update successfully");
        }

    }
}
