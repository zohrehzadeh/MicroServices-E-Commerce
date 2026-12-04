using Microsoft.AspNetCore.Mvc;

namespace MyShop.Api.Infrastructure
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