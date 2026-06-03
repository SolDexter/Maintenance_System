using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Maintenance_System.Migrations
{
    /// <inheritdoc />
    public partial class AddHostelEnum : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "Location",
                table: "MaintenanceTickets",
                newName: "RoomNumber");

            migrationBuilder.AddColumn<int>(
                name: "Hostel",
                table: "MaintenanceTickets",
                type: "int",
                nullable: false,
                defaultValue: 0);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Hostel",
                table: "MaintenanceTickets");

            migrationBuilder.RenameColumn(
                name: "RoomNumber",
                table: "MaintenanceTickets",
                newName: "Location");
        }
    }
}
