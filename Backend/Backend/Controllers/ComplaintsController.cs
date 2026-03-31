using Backend.Models;
using Backend.Services;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ComplaintsController : ControllerBase
    {
        private readonly ComplaintServices complaint;

        public ComplaintsController(ComplaintServices complaint)
        {
            this.complaint = complaint;
        }

        [HttpGet]
        public async Task<ActionResult<List<Complaint>>> getallComplaints()
        {
            return await complaint.getallComplaints();
        }
        [HttpPost]
        public async Task<ActionResult<Complaint>> addComplaint(Complaint c)
        {
            var newComplaint = await complaint.addComplaint(c);
            return Ok(newComplaint);
        }
        [HttpGet("{id}")]
        public async Task<ActionResult<Complaint>> GetById(int id)
        {
            var c = await complaint.GetById(id);
            if (c == null) return NotFound();
            return Ok(c);
        }

        [HttpPut("{id}")]
        public async Task<ActionResult<Complaint>> UpdateComplaint(int id, Complaint updatedComplaint)
        {
            var c = await complaint.UpdateComplaint(id, updatedComplaint);
            if (c == null) return NotFound();
            return Ok(c);
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteComplaint(int id)
        {
            var result = await complaint.DeleteComplaint(id);
            if (!result) return NotFound();
            return NoContent();


        }
    }
}
