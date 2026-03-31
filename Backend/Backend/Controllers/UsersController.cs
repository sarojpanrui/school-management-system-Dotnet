using Backend.Models;
using Backend.Services;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UsersController : ControllerBase
    {
        private readonly UserServices userServices;

        public UsersController(UserServices userServices)
        {
            this.userServices = userServices;
        }

        [HttpGet]
        
        public async Task<ActionResult<List<User>>> GetAllUsers()
        {
            var user = await userServices.GetAllUsers();
            return Ok(user);

        }

        [HttpPost("adduser")]
        
        public async Task<IActionResult> AddUser(User user)
        {
           var res = await userServices.AddUser(user);
            return Ok(res);
            
        }
        [HttpGet("{id}")]
        public async Task<IActionResult> GetUserById(int id)
        {
            var user =await userServices.GetUserById(id);
            return Ok(user);
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult<User>> DeleteUser(int id)
        {
            var user =await userServices.DeleteUser(id);
            return user;
        }

        [HttpPut("{id}")]
        public async Task<ActionResult<User>> UpdateUser(int id ,User user)
        {
            var res = await userServices.UpdateUser(id, user);
            return Ok(res);
        }
        [HttpGet("export/students")]
        public async Task<IActionResult> ExportStudents()
        {
            var file = await userServices.ExportStudentsToCSV();
            return File(file, "text/csv", "students.csv");
        }

        [HttpGet("export/teachers")]
        public async Task<IActionResult> ExportTeachers()
        {
            var file = await userServices.ExportTeachersToCSV();
            return File(file, "text/csv", "teachers.csv");
        }

        [HttpPut("updatePassword/{id}")]
        public async Task<ActionResult> UpdatePassword(int id,string password)
        {
            var res =await userServices.updatePassword(id, password);
            return Ok("password updated");
        }

        [HttpPut("updateProfileImage/{id}")]
        public async Task<IActionResult> UpdateProfileImage(int id, string imageUrl)
        {
            var res=await userServices.UpdateProfileImage(id, imageUrl);
            return Ok(res);
        }
    }
}
