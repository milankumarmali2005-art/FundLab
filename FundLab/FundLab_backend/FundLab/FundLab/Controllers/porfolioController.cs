using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.Security.Cryptography;
//using System.Web.Http;
using portfolioTracker.modelclass;
using portfolioTracker.BL;
using portfolioTracker.modelclass.ReqMoadalClass;

namespace portfolioTracker.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class porfolioController : ControllerBase
    {
        private readonly dbOperations _user;

        public porfolioController(dbOperations user)
        {
            _user = user;
        }

        #region Get Users
        [HttpGet]
        [Route("Users")]
        public IActionResult Index(string email)
        {

            //getUser user = new getUser();
            


            try
            {
               
                List<Users> users = _user.getUsers(email);
                
                return Ok(users);
            }
            catch (Exception ex)
            {
              
                return BadRequest(ex.Message);
            }
        }
        #endregion

        #region GET SCHEMES
        [HttpGet]
        [Route("Schemes")]
        public IActionResult getSchemes()
        {

            //getUser user = new getUser();



            try
            {

                List<Schemes> schemes = _user.GetScheme();

                return Ok(schemes);
            }
            catch (Exception ex)
            {

                return BadRequest(ex.Message);
            }
        }
        #endregion

        #region registerUse
        [HttpPost]
        [Route("RegUser")]
        public IActionResult regUser(RegUser r)
        {

            //getUser user = new getUser();



            try
            {

                bool result = _user.registerUser(r);

                return Ok(result);
            }
            catch (Exception ex)
            {

                return BadRequest(ex.Message);
            }
        }
        #endregion

        #region Register Investor
        [HttpPost]
        [Route("registerInvestor")]
        public IActionResult invest(RegInv i)
        {

            //getUser user = new getUser();



            try
            {

                bool result = _user.regInv(i);

                return Ok(result);
            }
            catch (Exception ex)
            {

                return BadRequest(ex.Message);
            }
        }

        #endregion

        #region folioCreation
        [HttpPost]
        [Route("folioCreation")]
        public IActionResult folio(folioCreation f)
        {

            //getUser user = new getUser();



            try
            {

                bool result = _user.folio(f);

                return Ok(result);
            }
            catch (Exception ex)
            {

                return BadRequest(ex.Message);
            }
        }
        #endregion

        #region Add Money
        [HttpPost]
        [Route("addMoney")]
        public IActionResult Addmoney(AddMoney a)
        {

            //getUser user = new getUser();



            try
            {

                bool result = _user.Addmoney(a);

                return Ok(result);
            }
            catch (Exception ex)
            {

                return BadRequest(ex.Message);
            }
        }
        #endregion

        #region InvestinScheme
        [HttpPost]
        [Route("invest")]
        public IActionResult invest(Invest i)
        {

            //getUser user = new getUser();



            try
            {

                bool result = _user.invest(i);

                return Ok(result);
            }
            catch (Exception ex)
            {

                return BadRequest(ex.Message);
            }
        }
        #endregion

        #region sell ms
        [HttpPost]
        [Route("SellMF")]
        public IActionResult sellMF(SellMF s)
        {

            //getUser user = new getUser();



            try
            {

                bool result = _user.sellMF(s);

                return Ok(result);
            }
            catch (Exception ex)
            {

                return BadRequest(ex.Message);
            }
        }
        #endregion

        #region Transaction History

        [HttpGet]
        [Route("Transactions")]
        public IActionResult transactionHistory(int investor_id)
        {

            //getUser user = new getUser();



            try
            {

                List<TransactionHistory> transaction = _user.transactionHistory(investor_id);

                return Ok(transaction);
            }
            catch (Exception ex)
            {

                return BadRequest(ex.Message);
            }
        }

        #endregion

        #region View Holding
        [HttpGet]
        [Route("holdings")]
        public IActionResult Holdings(int investor_id)
        {

            //getUser user = new getUser();



            try
            {

                List<Holdings> holdings = _user.Holdings(investor_id);

                return Ok(holdings);
            }
            catch (Exception ex)
            {

                return BadRequest(ex.Message);
            }
        }
        #endregion

        #region getBalance

        [HttpGet]
        [Route("getBalance")]
        public IActionResult getBalance(int investor_id, string t_pin)
        {



            try
            {

                double balance = _user.getBalance(investor_id, t_pin);

                return Ok(balance);
            }
            catch (Exception ex)
            {

                return BadRequest(ex.Message);
            }
        }
        #endregion

        #region GetInvestor
        [HttpGet]
        [Route("investor")]
        public IActionResult investor(int user_id)
        {

            //getUser user = new getUser();



            try
            {

                List<Investor> investor = _user.investor(user_id);

                if(investor.Count !=0 )
                {
                      return Ok(investor);
                }
                else
                {
                    return Ok(0);
                }

            }
            catch (Exception ex)
            {

                return BadRequest(ex.Message);
            }
        }
        #endregion

        #region View_folio
        [HttpGet]
        [Route("folios")]
        public IActionResult view_folio(int investor_id)
            {

            //getUser user = new getUser();



            try
            {

                List<ViewFolios> folios = _user.view_folio(investor_id);

                return Ok(folios);
            }
            catch (Exception ex)
            {

                return BadRequest(ex.Message);
            }
        }

        #endregion
    }
}
