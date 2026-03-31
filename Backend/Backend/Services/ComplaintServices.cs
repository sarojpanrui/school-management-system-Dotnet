using Backend.Models;
using Microsoft.EntityFrameworkCore;

namespace Backend.Services
{
    public class ComplaintServices
    {
        private readonly SchoolManagementSystemContext complaint;

        public ComplaintServices(SchoolManagementSystemContext complaint)
        {
            this.complaint = complaint;
        }

        public async Task<Complaint> addComplaint(Complaint c)
        {
            await complaint.Complaints.AddAsync(c);
            await complaint.SaveChangesAsync();
            return c;
        }
        public async Task<List<Complaint>> getallComplaints()
        {
            return await complaint.Complaints.ToListAsync();
        }
         public async Task<Complaint?> GetById(int id)
        {
            return await complaint.Complaints.FindAsync(id);
        }
        public async Task<Complaint?> UpdateComplaint(int id, Complaint updatedComplaint)
        {
            var c = await complaint.Complaints.FindAsync(id);
            if (complaint == null) return null;

            c.Description = updatedComplaint.Description;
            c.State = updatedComplaint.State;

            
            await complaint.SaveChangesAsync();
            return c;
        }

        public async Task<bool> DeleteComplaint(int id)
        {
            var c = await complaint.Complaints.FindAsync(id);
            if (complaint == null) return false;
            complaint.Complaints.Remove(c);
            await complaint.SaveChangesAsync();
            return true;
        }
    }
}
