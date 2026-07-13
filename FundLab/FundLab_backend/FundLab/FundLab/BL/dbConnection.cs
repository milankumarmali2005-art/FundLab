using Microsoft.Extensions.Configuration;

namespace portfolioTracker.BL
{
    public class dbConnection
    {
        private readonly string _connectionString;

        // 1. .NET injects the Configuration here
        public dbConnection(IConfiguration configuration)
        {
            _connectionString = configuration["ConnectionStrings:DefaultConnection"];
        }   

        public string GetConnectionString()
        {
            return _connectionString;
        }
    }
}