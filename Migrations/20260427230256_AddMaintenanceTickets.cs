using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Maintenance_System.Migrations
{
    /// <inheritdoc />
    public partial class AddMaintenanceTickets : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_MaintenanceTickets_Users_ReportedByUserId",
                table: "MaintenanceTickets");

            migrationBuilder.RenameColumn(
                name: "ReportedByUserId",
                table: "MaintenanceTickets",
                newName: "StudentId");

            migrationBuilder.RenameColumn(
                name: "CreatedDate",
                table: "MaintenanceTickets",
                newName: "CreatedAt");

            migrationBuilder.RenameIndex(
                name: "IX_MaintenanceTickets_ReportedByUserId",
                table: "MaintenanceTickets",
                newName: "IX_MaintenanceTickets_StudentId");

            migrationBuilder.AddColumn<int>(
                name: "Category",
                table: "MaintenanceTickets",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "TechnicianId",
                table: "MaintenanceTickets",
                type: "int",
                nullable: true);

            migrationBuilder.CreateIndex(
                name: "IX_MaintenanceTickets_TechnicianId",
                table: "MaintenanceTickets",
                column: "TechnicianId");

            migrationBuilder.AddForeignKey(
                name: "FK_MaintenanceTickets_Users_StudentId",
                table: "MaintenanceTickets",
                column: "StudentId",
                principalTable: "Users",
                principalColumn: "UserId",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_MaintenanceTickets_Users_TechnicianId",
                table: "MaintenanceTickets",
                column: "TechnicianId",
                principalTable: "Users",
                principalColumn: "UserId",
                onDelete: ReferentialAction.Restrict);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_MaintenanceTickets_Users_StudentId",
                table: "MaintenanceTickets");

            migrationBuilder.DropForeignKey(
                name: "FK_MaintenanceTickets_Users_TechnicianId",
                table: "MaintenanceTickets");

            migrationBuilder.DropIndex(
                name: "IX_MaintenanceTickets_TechnicianId",
                table: "MaintenanceTickets");

            migrationBuilder.DropColumn(
                name: "Category",
                table: "MaintenanceTickets");

            migrationBuilder.DropColumn(
                name: "TechnicianId",
                table: "MaintenanceTickets");

            migrationBuilder.RenameColumn(
                name: "StudentId",
                table: "MaintenanceTickets",
                newName: "ReportedByUserId");

            migrationBuilder.RenameColumn(
                name: "CreatedAt",
                table: "MaintenanceTickets",
                newName: "CreatedDate");

            migrationBuilder.RenameIndex(
                name: "IX_MaintenanceTickets_StudentId",
                table: "MaintenanceTickets",
                newName: "IX_MaintenanceTickets_ReportedByUserId");

            migrationBuilder.AddForeignKey(
                name: "FK_MaintenanceTickets_Users_ReportedByUserId",
                table: "MaintenanceTickets",
                column: "ReportedByUserId",
                principalTable: "Users",
                principalColumn: "UserId",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
