using System.Formats.Asn1;
using System.Timers;

namespace portfolioTracker.modelclass
{
    public class TransactionHistory
    {

        public int trn_id { get; set; }
        public int trn_scheme_code { get; set; }
        public int trn_folio_id { get; set; }
        public string trn_type { get; set; }
        public decimal trn_amount { get; set; }
        public decimal trn_nav { get; set; }
        public decimal trn_units { get; set; }
        public decimal curr_units { get; set; }
        public DateOnly trn_date { get; set; }
        public TimeOnly trn_time { get; set; }
        public string trn_status { get; set; }
    }
}
