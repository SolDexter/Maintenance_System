using System.ComponentModel.DataAnnotations;
using Maintenance_System.Models.Enums;

namespace Maintenance_System.Models
{
    public class MaintenanceTicket
    {
        [Key]
        public int TicketId { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string Location { get; set; } = string.Empty;
        public string? ImageUrl { get; set; }
        public TicketStatus Status { get; set; } = TicketStatus.Pending;
        public DateTime CreatedDate { get; set; } = DateTime.UtcNow;
        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
        public int ReportedByUserId { get; set; }
        public User ReportedBy { get; set; } = null!;
        public ICollection<AssignmentLog> AssignmentLogs { get; set; }
            = new List<AssignmentLog>();
    }
}
