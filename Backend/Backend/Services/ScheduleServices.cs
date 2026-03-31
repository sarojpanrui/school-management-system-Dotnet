using Backend.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Backend.Services
{
    public class ScheduleServices
    {
        private readonly SchoolManagementSystemContext scheduleContext;

        public ScheduleServices(SchoolManagementSystemContext scheduleContext)
        {
            this.scheduleContext = scheduleContext;
        }

        public async Task<Schedule> AddClass(Schedule classSchedule)
        {
            scheduleContext.Schedules.Add(classSchedule);
            await scheduleContext.SaveChangesAsync();
            return classSchedule;
        }
        public async Task<ActionResult<List<Schedule>>> GetAllClasses()
        {
            var schedules = await scheduleContext.Schedules.ToListAsync();
            return schedules;
        }

        public Task<ActionResult<Schedule>> GetClassById(int id)
        {
            var schedule = scheduleContext.Schedules.FirstOrDefault(s => s.Id == id);
            if (schedule == null)
                return Task.FromResult<ActionResult<Schedule>>(new NotFoundResult());
            return Task.FromResult<ActionResult<Schedule>>(schedule);
        }

        public Task<ActionResult> DeleteClass(int id)
        {
            var schedule = scheduleContext.Schedules.Find(id);
            if (schedule == null)
                return Task.FromResult<ActionResult>(new NotFoundResult());
            scheduleContext.Schedules.Remove(schedule);
            scheduleContext.SaveChanges();
            return Task.FromResult<ActionResult>(new NoContentResult());
        }

        public Task<ActionResult> UpdateClass(int id, Schedule updatedSchedule)
        {
            var schedule = scheduleContext.Schedules.Find(id);
            if (schedule == null)
                return Task.FromResult<ActionResult>(new NotFoundResult());
            schedule.Std = updatedSchedule.Std;
            schedule.Section = updatedSchedule.Section;
            schedule.Day = updatedSchedule.Day;
            schedule.StartTime = updatedSchedule.StartTime;
            schedule.EndTime = updatedSchedule.EndTime;

            schedule.TeacherId = updatedSchedule.TeacherId;
            schedule.TeacherName = updatedSchedule.TeacherName;
            schedule.Subject = updatedSchedule.Subject;
            scheduleContext.SaveChanges();
            return Task.FromResult<ActionResult>(new OkObjectResult(schedule));

        }
    }
}
