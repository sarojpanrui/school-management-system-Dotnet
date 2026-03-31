using Backend.Models;
using Backend.Services;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class NoticeController : ControllerBase
    {
        private readonly NoticeServices noticeService;

        public NoticeController(NoticeServices noticeService)
        {
            this.noticeService = noticeService;
        }
        [HttpPost]
        public async Task<ActionResult> addNotice(Notice n)
        {
            await noticeService.addNotice(n);
            return Ok(n);
        }
        [HttpGet]
        public async Task<ActionResult<List<Notice>>> getAllNotice()
        {
            var notices = await noticeService.getallNotice();
            return Ok(notices);
        }
        [HttpGet("{id}")]
        public async Task<ActionResult<Notice?>> GetById(int id)
        {
            var n= await noticeService.GetById(id);
            return Ok(n);

        }
        [HttpPut("{id}")]
        public async Task<ActionResult<Notice?>> UpdateNotice(int id, Notice updatedNotice)
        {
            var n = await noticeService.UpdateNotice(id, updatedNotice);
            return Ok(n);
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult<Notice?>> DeleteNotice(int id)
        {
            var n = await noticeService.DeleteNotice(id);
            return Ok(n);
        }
    }
}
