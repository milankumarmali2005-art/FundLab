namespace portfolioTracker.modelclass
{
    public class Holdings
    {
       public int holding_id { get; set; }
       public int folio_id { get; set; }
       public int scheme_code { get; set; }
       public decimal invested_amount { get; set; }
       public decimal units { get; set; }
       public decimal current_value { get; set; }
        

       public string folio_name { get; set; }
       public string scheme_name { get; set; }
    }
}
