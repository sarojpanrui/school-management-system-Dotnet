using Backend.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Backend.Services
{
    public class NoticeServices
    {
        private readonly SchoolManagementSystemContext notice;

        public NoticeServices(SchoolManagementSystemContext notice)
        {
            this.notice = notice;
        }

        public async Task<Notice> addNotice(Notice n)
        {
            await notice.Notices.AddAsync(n);
            await notice.SaveChangesAsync();

            return n;
        }

        public async Task<ActionResult<List<Notice>>> getallNotice()
        {
            var notices=await notice.Notices.ToListAsync();
            return notices;
        }

        public async Task<Notice?> GetById(int id)
        {
            return await notice.Notices.FindAsync(id);
        }

        public async Task<Notice?> UpdateNotice(int id, Notice updatedNotice)
        {
            var n = await notice.Notices.FindAsync(id);

            if (notice == null) return null;

            n.Title = updatedNotice.Title;
            n.Description = updatedNotice.Description;
           
          

            await notice.SaveChangesAsync();
            return n;
        }
        public async Task<bool> DeleteNotice(int id)
        {
            var n = await notice.Notices.FindAsync(id);

            if (notice == null) return false;

            notice.Notices.Remove(n);
            await notice.SaveChangesAsync();
            return true;
        }



    }
}
