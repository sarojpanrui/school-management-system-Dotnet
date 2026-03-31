using Backend.Models;

namespace Backend.Interfaces
{
    public interface IAuthServices
    {
        Task<string> RegisterAsync(User model);
        Task<string> LoginAsync(LoginDto model);
    }
}
