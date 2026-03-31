using Backend.Models;
using Backend.Services;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ScheduleController : ControllerBase
    {
        private readonly ScheduleServices scheduleServices;

        public ScheduleController(ScheduleServices scheduleServices)
        {
            this.scheduleServices = scheduleServices;
        }

        [HttpGet]
        public async Task<ActionResult<List<Schedule>>> GetAllSchedules()
        {
            var schedules = await scheduleServices.GetAllClasses();
            return Ok(schedules);
        }

        [HttpPost]
        public async Task<ActionResult> AddSchedule(Schedule schedule)
        {
            await scheduleServices.AddClass(schedule);
            return Ok(schedule);
        }
        [HttpPut("{id}")]
        public async Task<ActionResult> UpdateSchedule(int id,Schedule schedule)
        {
            var updatedSchedule = await scheduleServices.UpdateClass(id,schedule);
            if (updatedSchedule == null) return NotFound();
            return Ok(updatedSchedule);
        }
        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteSchedule(int id)
        {
            var result = await scheduleServices.DeleteClass(id);

            return Ok(result);
        }
    }
    }
