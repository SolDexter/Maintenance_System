using Maintenance_System.Data;
using Maintenance_System.Services;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using CloudinaryDotNet;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(
        builder.Configuration.GetConnectionString("DefaultConnection"))
    );

var jwtIssuer = builder.Configuration["Jwt:Issuer"]!;
var jwtAudience = builder.Configuration["Jwt:Audience"]!;
var jwtKey = builder.Configuration["Jwt:SecretKey"]!;

var signingKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtKey));

var cloudinaryAccount = new Account(
    builder.Configuration["Cloudinary:CloudName"],
    builder.Configuration["Cloudinary:ApiKey"],
    builder.Configuration["Cloudinary:ApiSecret"]
);

builder.Services
    .AddAuthentication(options =>
    {
        options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
        options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
    })
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidIssuer = jwtIssuer,

            ValidateAudience = true,
            ValidAudience = jwtAudience,

            ValidateIssuerSigningKey = true,
            IssuerSigningKey = signingKey,

            ValidateLifetime = true,
            ClockSkew = TimeSpan.Zero
        };
    });

builder.Services.AddSingleton(new Cloudinary(cloudinaryAccount));

builder.Services.AddAuthorization();

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddControllers();

builder.Services.AddScoped<Maintenance_System.Services.AuthService>();

builder.Services.AddScoped<AuthService>();
builder.Services.AddScoped<TicketService>();
builder.Services.AddScoped<IPhotoService, PhotoService>();

var app = builder.Build();

// SUPERADMIN SEEDER 
// Create a temporary scope to access the database on startup
using (var scope = app.Services.CreateScope())
{
var db = scope.ServiceProvider.GetRequiredService<Maintenance_System.Data.AppDbContext>();

// Check if ANY Admin exists in the database
if (!db.Users.Any(u => u.Role == Maintenance_System.Models.Enums.UserRole.Admin))
    {
    var superAdmin = new Maintenance_System.Models.User
    {
    FullName = "System Administrator",
    Email = "admin@redeemers.edu.ng",
    // Hash a default secure password
    PasswordHash = BCrypt.Net.BCrypt.HashPassword("Admin@123!"),
    Role = Maintenance_System.Models.Enums.UserRole.Admin,
    CreatedDate = DateTime.UtcNow
    };

    db.Users.Add(superAdmin);
    db.SaveChanges();
    }
}

    // Configure the HTTP request pipeline.
    if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

app.Run();
