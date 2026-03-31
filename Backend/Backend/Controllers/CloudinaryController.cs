using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CloudinaryController : ControllerBase
    {
        private readonly CloudinaryService _cloudinary;

        public CloudinaryController(CloudinaryService cloudinary)
        {
            _cloudinary = cloudinary;
        }
        [HttpPost("upload")]
        [Consumes("multipart/form-data")]
        public async Task<IActionResult> Upload(IFormFile file)
        {
            var url = await _cloudinary.UploadImageAsync(file);
            return Ok(new { imageUrl = url });
        }
    }
}
