using Backend.Interfaces;
using Backend.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly IAuthServices authServices;

        public AuthController(IAuthServices authServices)
        {
            this.authServices = authServices;
        }
        [HttpPost("register")]
        public async Task<IActionResult> Register(User model)
        {
            var result = await authServices.RegisterAsync(model);

            if (result == "User already exists")
                return BadRequest(result);

            return Ok(result);
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginDto model)
        {
            var token = await authServices.LoginAsync(model);

            if (token == null)
                return Unauthorized("Invalid credentials");

            return Ok(new
            {
                Token = token
            });
        }
        
    }
}
