using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;

namespace MyShop.Shared.Infrastructure
{
    public abstract class ApiControllerBase : ControllerBase
    {
        protected ActionResult ErrorResponse(
            ILogger logger,
            Exception ex,
            string safeMessage)
        {
            logger.LogError(ex, "{Source}: {SafeMessage}", GetType().Name, safeMessage);
            return Problem(
                detail: safeMessage,
                statusCode: StatusCodes.Status500InternalServerError);
        }
    }
}
