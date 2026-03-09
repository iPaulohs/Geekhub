namespace Geekhub.API.Presentation.Controllers
{
    [ApiController]
    [Route("[Controller]")]
    [Authorize(Policy = "RegisteredUser")]
    public class UserController : ControllerBase
    {

    }
}
