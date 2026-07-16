using Npgsql; // Changed from System.Data.SqlClient
using portfolioTracker.modelclass;
using portfolioTracker.modelclass.ReqMoadalClass;
using System.Data;

namespace portfolioTracker.BL
{
    public class dbOperations
    {

        static string connection;
        private readonly dbConnection _db;


        public dbOperations(dbConnection db)
        {
            _db = db;
            string connection1 = _db.GetConnectionString();
            connection = connection1;
        }

        #region GET USERS
        public List<Users> getUsers(string email)
        {
           
            List<Users> users = new List<Users>();

            // Changed SqlConnection to NpgsqlConnection
            using (NpgsqlConnection con = new NpgsqlConnection(connection))
            {
                // Changed SqlCommand to NpgsqlCommand
                NpgsqlCommand cmd = new NpgsqlCommand("select * from get_users(@flag)", con);
                cmd.CommandType = CommandType.Text;
                cmd.Parameters.AddWithValue("@flag", email);
                con.Open();

                // Changed SqlDataAdapter to NpgsqlDataAdapter
                NpgsqlDataAdapter dataAdapter = new NpgsqlDataAdapter(cmd);
                DataSet ds = new DataSet();
                dataAdapter.Fill(ds);

                DataTable dt = ds.Tables[0];

                if (dt != null)
                {
                    foreach (DataRow dr in dt.Rows)
                    {
                        Users user = new Users();

                        user.user_id = Convert.ToInt32(dr["user_id"]);
                        user.email = Convert.ToString(dr["user_email"]);
                        user.password = Convert.ToString(dr["user_password"]);
                        

                        users.Add(user);
                    }
                }
            }

            return users;
        }
        #endregion

        #region GET SCHEMES

        public List<Schemes> GetScheme()
        {
            string connection = _db.GetConnectionString();
            List<Schemes> schemes = new List<Schemes>();

            using (NpgsqlConnection con = new NpgsqlConnection(connection))
            {
                // Use your existing query
                using (NpgsqlCommand cmd = new NpgsqlCommand("select * from get_scheme_nav()", con))
                {
                    cmd.CommandType = CommandType.Text;
                    con.Open();

                    // ExecuteReader streams the data directly from PostgreSQL
                    using (NpgsqlDataReader reader = cmd.ExecuteReader())
                    {
                        // 1. Get the column positions exactly ONCE before the loop starts
                        int colSchemeCode = reader.GetOrdinal("scheme_code");
                        int colSchemeName = reader.GetOrdinal("scheme_name");
                        int colFundHouse = reader.GetOrdinal("fund_house");
                        int colSchemeType = reader.GetOrdinal("scheme_type");
                        int colSchemeCategory = reader.GetOrdinal("scheme_category");
                        int colNav = reader.GetOrdinal("nav");
                        int colNavDate = reader.GetOrdinal("nav_date");
                        //int colIsInGrowth = reader.GetOrdinal("isingrowth");
                        //int colIsInDivReinvestment = reader.GetOrdinal("isindivreinvestment");

                        // 2. reader.Read() moves to the next row efficiently
                        int count= 1;
                        while (reader.Read())
                        {
                            Schemes scheme = new Schemes();

                            // 3. Grab the data by index using the native Npgsql types
                            scheme.count = count;
                            scheme.scheme_code = reader.GetInt32(colSchemeCode);
                            scheme.scheme_name = reader.GetString(colSchemeName);
                            scheme.fund_house = reader.GetString(colFundHouse);
                            scheme.scheme_type = reader.GetString(colSchemeType);
                            scheme.scheme_category = reader.GetString(colSchemeCategory);
                            scheme.nav = reader.GetDouble(colNav);
                            scheme.nav_date = reader.GetDateTime(colNavDate);
                            //scheme.isingrowth = reader.IsDBNull(colIsInGrowth) ? null : reader.GetString(colIsInGrowth); ;
                            //scheme.isindivreinvestment = reader.IsDBNull(colIsInDivReinvestment) ? null:reader.GetString(colIsInDivReinvestment);

                            schemes.Add(scheme);
                            count++;
                        }
                    }
                }
            }

            return schemes;
        }
        #endregion

        #region register user
        public bool registerUser(RegUser r)
        {
            using (NpgsqlConnection con = new NpgsqlConnection(connection))
            {
               

                    NpgsqlCommand cmd = new NpgsqlCommand("register_user", con);
                    cmd.CommandType = CommandType.StoredProcedure;

                
                    cmd.Parameters.AddWithValue("@r_email", r.email);
                    cmd.Parameters.AddWithValue("@r_password", r.password);
                

                    con.Open();
                    int row = cmd.ExecuteNonQuery();

                //NpgsqlDataAdapter dataAdapter = new NpgsqlDataAdapter(cmd);
                //DataSet ds = new DataSet();
                //dataAdapter.Fill(ds);
                return true;

                
            }
        }
        #endregion

        #region Register Investor

        public bool regInv(RegInv i)
        {
            using (NpgsqlConnection con = new NpgsqlConnection(connection))
            {


                NpgsqlCommand cmd = new NpgsqlCommand("register_investor", con);
                cmd.CommandType = CommandType.StoredProcedure;


                cmd.Parameters.AddWithValue("@r_user_id", i.user_id);
                cmd.Parameters.AddWithValue("@f_name", i.f_name);
                cmd.Parameters.AddWithValue("@m_name", i.m_name);
                cmd.Parameters.AddWithValue("@l_name", i.l_name);
                cmd.Parameters.AddWithValue("@mobile", i.mobile);
                cmd.Parameters.AddWithValue("@pan", i.pan);
                cmd.Parameters.AddWithValue("@transaction_pin", i.transaction_pin);
     
                con.Open();
                int row = cmd.ExecuteNonQuery();

              
                return true;


            }
        }

        #endregion

        #region FOLIO CREATION
        public bool folio(folioCreation f)
        {
            using (NpgsqlConnection con = new NpgsqlConnection(connection))
            {


                NpgsqlCommand cmd = new NpgsqlCommand("folio_creation", con);
                cmd.CommandType = CommandType.StoredProcedure;


                cmd.Parameters.AddWithValue("@investor_id", f.investor_id);
                cmd.Parameters.AddWithValue("@folio_name", f.folio_name);
               
                con.Open();
                int row = cmd.ExecuteNonQuery();


                return true;


            }
        }

        #endregion

        #region AddMoney
        public bool Addmoney(AddMoney a)
        {
            using (NpgsqlConnection con = new NpgsqlConnection(connection))
            {


                NpgsqlCommand cmd = new NpgsqlCommand("addmoney", con);
                cmd.CommandType = CommandType.StoredProcedure;


                cmd.Parameters.AddWithValue("@r_investor_id", a.investor_id);
                cmd.Parameters.AddWithValue("@amount", a.amount);
                cmd.Parameters.AddWithValue("@t_pin", a.t_pin);

                con.Open();
                int row = cmd.ExecuteNonQuery();


                return true;


            }
        }

        #endregion

        #region Invest
        public bool invest(Invest i)
        {

            using (NpgsqlConnection con = new NpgsqlConnection(connection))
            {


                NpgsqlCommand cmd = new NpgsqlCommand("investment", con);
                cmd.CommandType = CommandType.StoredProcedure;


                cmd.Parameters.AddWithValue("@r_folio_id", i.folio_id);
                cmd.Parameters.AddWithValue("@r_scheme_code", i.scheme_code);
                cmd.Parameters.AddWithValue("@amount", i.amount);
                cmd.Parameters.AddWithValue("@r_t_pin", i.tpin);

                con.Open();
                int row = cmd.ExecuteNonQuery();


                return true;


            }
        }
        #endregion

        #region SELL MF
        public bool sellMF(SellMF s)
        {

            using (NpgsqlConnection con = new NpgsqlConnection(connection))
            {


                NpgsqlCommand cmd = new NpgsqlCommand("sell_mf", con);
                cmd.CommandType = CommandType.StoredProcedure;


                cmd.Parameters.AddWithValue("@r_folio_id", s.folio_id);
                cmd.Parameters.AddWithValue("@r_scheme_code", s.scheme_code);
                cmd.Parameters.AddWithValue("@amount", s.amount);
                cmd.Parameters.AddWithValue("@r_t_pin", s.tpin);

                con.Open();
                int row = cmd.ExecuteNonQuery();

                if (row > 0)
                {
                    return true;
                }
                else
                {
                    return false;
                }
                


            }
        }
        #endregion

        #region Transaction History
        public List<TransactionHistory> transactionHistory(int investor_id)
        {

            List<TransactionHistory> transaction = new List<TransactionHistory>();

            // Changed SqlConnection to NpgsqlConnection
            using (NpgsqlConnection con = new NpgsqlConnection(connection))
            {
                // Changed SqlCommand to NpgsqlCommand
                NpgsqlCommand cmd = new NpgsqlCommand("select * from view_history(@flag)", con);
                cmd.CommandType = CommandType.Text;
                cmd.Parameters.AddWithValue("@flag", investor_id);
                con.Open();

                // Changed SqlDataAdapter to NpgsqlDataAdapter
                NpgsqlDataAdapter dataAdapter = new NpgsqlDataAdapter(cmd);
                DataSet ds = new DataSet();
                dataAdapter.Fill(ds);

                DataTable dt = ds.Tables[0];

                if (dt != null)
                {
                    int t_id = 1;
                    foreach (DataRow dr in dt.Rows)
                    {
                        TransactionHistory trn = new TransactionHistory();

                        trn.trn_id = t_id;
                        trn.trn_scheme_code = Convert.ToInt32(dr["scheme_code"]);
                        trn.trn_folio_id = Convert.ToInt32(dr["trn_folio_id"]);
                        trn.trn_type = Convert.ToString(dr["trn_type"]);
                        trn.trn_amount = Convert.ToDecimal(dr["trn_amount"]);
                        trn.trn_nav = Convert.ToDecimal(dr["trn_nav"]);
                        trn.trn_units = Convert.ToDecimal(dr["trn_units"]);
                        trn.curr_units = Convert.ToDecimal(dr["curr_units"]);
                        trn.trn_date = (DateOnly)dr["trn_date"];
                        trn.trn_time = (TimeOnly)dr["trn_time"];
                        trn.trn_status = Convert.ToString(dr["trn_status"]);

                        transaction.Add(trn);
                        t_id++;
                    }
                }
            }

            return transaction;
        }
        #endregion

        #region View Holdings
        public List<Holdings> Holdings(int investor_id)
        {

            List<Holdings> holdings = new List<Holdings>();

            // Changed SqlConnection to NpgsqlConnection
            using (NpgsqlConnection con = new NpgsqlConnection(connection))
            {
                // Changed SqlCommand to NpgsqlCommand
                NpgsqlCommand cmd = new NpgsqlCommand("select * from view_holdings(@flag)", con);
                cmd.CommandType = CommandType.Text;
                cmd.Parameters.AddWithValue("@flag", investor_id);
                con.Open();

                // Changed SqlDataAdapter to NpgsqlDataAdapter
                NpgsqlDataAdapter dataAdapter = new NpgsqlDataAdapter(cmd);
                DataSet ds = new DataSet();
                dataAdapter.Fill(ds);

                DataTable dt = ds.Tables[0];

                if (dt != null)
                {
                    foreach (DataRow dr in dt.Rows)
                    {
                        Holdings holding = new Holdings();

                        holding.holding_id = Convert.ToInt32(dr["holding_id"]);
                        holding.folio_id = Convert.ToInt32(dr["folio_id"]);
                        holding.scheme_code = Convert.ToInt32(dr["scheme_code"]);
                        holding.invested_amount = Convert.ToDecimal(dr["invested_amount"]);
                        holding.units = Convert.ToDecimal(dr["units"]);
                        holding.current_value = Convert.ToDecimal(dr["current_value"]);
                        holding.folio_name = Convert.ToString(dr["folio_name"]);
                        holding.scheme_name = Convert.ToString(dr["scheme_name"]);


                        holdings.Add(holding);
                    }
                }
            }

            return holdings;
        }
        #endregion

        #region getBalance
        public double getBalance(int investor_id, string t_pin)
        {

            double Balance = 0;

            // Changed SqlConnection to NpgsqlConnection
            using (NpgsqlConnection con = new NpgsqlConnection(connection))
            {
                // Changed SqlCommand to NpgsqlCommand
                NpgsqlCommand cmd = new NpgsqlCommand("select * from getBalance(@flag, @t_pin)", con);
                cmd.CommandType = CommandType.Text;
                cmd.Parameters.AddWithValue("@flag", investor_id);
                cmd.Parameters.AddWithValue("@t_pin", t_pin);
                con.Open();

                // Changed SqlDataAdapter to NpgsqlDataAdapter
                NpgsqlDataAdapter dataAdapter = new NpgsqlDataAdapter(cmd);
                DataSet ds = new DataSet();
                dataAdapter.Fill(ds);

                DataTable dt = ds.Tables[0];

                if (dt != null)
                {
                    foreach (DataRow dr in dt.Rows)
                    {
                        Balance = Convert.ToDouble(dr["curr_balance"]); 
                    }
                }
            }

            return Balance;
        }
        #endregion

        #region investor
        public List<Investor> investor(int user_id)
        {

            List<Investor> investordata = new List<Investor>();

            // Changed SqlConnection to NpgsqlConnection
            using (NpgsqlConnection con = new NpgsqlConnection(connection))
            {
                // Changed SqlCommand to NpgsqlCommand
                NpgsqlCommand cmd = new NpgsqlCommand("select * from get_investor(@flag)", con);
                cmd.CommandType = CommandType.Text;
                cmd.Parameters.AddWithValue("@flag", user_id);
                con.Open();

                // Changed SqlDataAdapter to NpgsqlDataAdapter
                NpgsqlDataAdapter dataAdapter = new NpgsqlDataAdapter(cmd);
                DataSet ds = new DataSet();
                dataAdapter.Fill(ds);

                DataTable dt = ds.Tables[0];

                if (dt != null)
                {
                    foreach (DataRow dr in dt.Rows)
                    {
                        Investor inv = new Investor();

                        inv.id = Convert.ToInt32(dr["id"]);
                        inv.email = Convert.ToString(dr["email"]);
                        inv.Mobile = Convert.ToInt64(dr["Mobile"]);
                        inv.FirstName = Convert.ToString(dr["FirstName"]);
                        inv.MiddleName = Convert.ToString(dr["MiddleName"]);
                        inv.LastName = Convert.ToString(dr["LastName"]);
                        inv.PAN = Convert.ToString(dr["PAN"]);

                        investordata.Add(inv);
                    }
                }
            }

            return investordata;
        }
        #endregion

        #region View Folio
        public List<ViewFolios> view_folio(int investor_id)
        {

            List<ViewFolios> folios = new List<ViewFolios>();

            // Changed SqlConnection to NpgsqlConnection
            using (NpgsqlConnection con = new NpgsqlConnection(connection))
            {
                // Changed SqlCommand to NpgsqlCommand
                NpgsqlCommand cmd = new NpgsqlCommand("select * from view_folio(@flag)", con);
                cmd.CommandType = CommandType.Text;
                cmd.Parameters.AddWithValue("@flag", investor_id);
                con.Open();

                // Changed SqlDataAdapter to NpgsqlDataAdapter
                NpgsqlDataAdapter dataAdapter = new NpgsqlDataAdapter(cmd);
                DataSet ds = new DataSet();
                dataAdapter.Fill(ds);

                DataTable dt = ds.Tables[0];

                if (dt != null)
                {
                    foreach (DataRow dr in dt.Rows)
                    {
                        ViewFolios folio = new ViewFolios();

                        folio.folio_id = Convert.ToInt32(dr["folio_id"]);
                        folio.folio_name = Convert.ToString(dr["folio_name"]);
                       

                        folios.Add(folio);
                    }
                }
            }

            return folios;
        }
        #endregion
    }
}