namespace portfolioTracker.modelclass
{
    public class Schemes
    {
  
        public int count { get; set; }
        public int scheme_code {  get; set; }

        public string scheme_name { get; set; }

        public string fund_house {  get; set; }

        public string scheme_type { get; set; }

        public string scheme_category { get; set; }

        public double nav {  get; set; }

        public DateTime nav_date { get; set; }

        //public string? isingrowth { get; set; } 

        //public string? isindivreinvestment {  get; set; }

    }
}
